
import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { synthesizeSpeech, transcribeSpeech } from "@/lib/assistant.functions";
import type { Lang } from "@/lib/i18n";

export type MicError = "denied" | "unsupported" | "failed" | null;

async function blobToBase64(blob: Blob): Promise<string> {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";

  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(
      ...bytes.subarray(i, Math.min(i + chunkSize, bytes.length)),
    );
  }

  return btoa(binary);
}

export function useSpeechInput(lang: Lang, onFinal: (text: string) => void) {
  const transcribe = useServerFn(transcribeSpeech);

  const [listening, setListening] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [error, setError] = useState<MicError>(null);

  const recorder = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const cleanupRef = useRef<() => void>(() => {});
  const active = useRef(true);
  const final = useRef(onFinal);

  final.current = onFinal;

  const stop = useCallback(() => {
    const rec = recorder.current;

    if (rec?.state === "recording") {
      rec.stop();
    }

    cleanupRef.current();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setListening(false);
  }, []);

  const start = useCallback(async () => {
    if (recorder.current?.state === "recording" || transcribing) return;

    setError(null);

    if (
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setError("unsupported");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      if (!active.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;

      const supportedTypes = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
        "audio/ogg;codecs=opus",
      ];

      const mimeType = supportedTypes.find((type) =>
        MediaRecorder.isTypeSupported(type),
      );

      const rec = new MediaRecorder(
        stream,
        mimeType ? { mimeType } : undefined,
      );

      recorder.current = rec;

      const chunks: Blob[] = [];

      rec.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      rec.onerror = () => {
        if (active.current) setError("failed");
        stop();
      };

      rec.onstop = async () => {
        cleanupRef.current();
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;

        if (!active.current) return;

        setListening(false);

        const audioBlob = new Blob(chunks, {
          type: rec.mimeType || "audio/webm",
        });

        if (!audioBlob.size) {
          setError("failed");
          return;
        }

        setTranscribing(true);

        try {
          const base64Audio = await blobToBase64(audioBlob);

          const actualMimeType = (
            audioBlob.type || "audio/webm"
          ).split(";")[0];

          const result = await transcribe({
            data: {
              audio: base64Audio,
              mimeType: actualMimeType,
              lang,
            },
          });

          if (!active.current) return;

          if (result.ok && result.text.trim()) {
            final.current(result.text.trim());
          } else {
            setError("failed");
          }
        } catch (error) {
          console.error("Speech transcription failed:", error);

          if (active.current) {
            setError("failed");
          }
        } finally {
          if (active.current) {
            setTranscribing(false);
          }
        }
      };

      rec.start(250);
      setListening(true);

      const context = new AudioContext();
      const analyser = context.createAnalyser();

      analyser.fftSize = 512;

      context.createMediaStreamSource(stream).connect(analyser);

      const samples = new Uint8Array(analyser.fftSize);

      let heard = false;
      let lastVoice = Date.now();
      const started = Date.now();

      const timer = window.setInterval(() => {
        analyser.getByteTimeDomainData(samples);

        const rms = Math.sqrt(
          samples.reduce(
            (sum, value) => sum + ((value - 128) / 128) ** 2,
            0,
          ) / samples.length,
        );

        if (rms > 0.02) {
          heard = true;
          lastVoice = Date.now();
        }

        if (
          (heard && Date.now() - lastVoice > 1800) ||
          Date.now() - started > 45000
        ) {
          stop();
        }
      }, 150);

      cleanupRef.current = () => {
        window.clearInterval(timer);
        void context.close().catch(() => {});
        cleanupRef.current = () => {};
      };
    } catch (error) {
      console.error("Microphone access failed:", error);

      if (active.current) {
        setError(
          error instanceof DOMException &&
            (error.name === "NotAllowedError" ||
              error.name === "PermissionDeniedError")
            ? "denied"
            : "failed",
        );
      }

      stop();
    }
  }, [lang, stop, transcribe, transcribing]);

  useEffect(() => {
    active.current = true;

    return () => {
      active.current = false;
      stop();
    };
  }, [stop]);

  return {
    listening,
    transcribing,
    interim: "",
    error,
    start,
    stop,
    clearError: () => setError(null),
  };
}

export function speechChunks(text: string): string[] {
  const parts = text.match(/[^.!?\n]+[.!?\n]*/g) ?? [text];
  const chunks: string[] = [];
  let chunk = "";

  for (const part of parts) {
    if (chunk.length + part.length > 1600 && chunk) {
      chunks.push(chunk.trim());
      chunk = "";
    }

    if (part.length > 1600) {
      for (let i = 0; i < part.length; i += 1600) {
        chunks.push(part.slice(i, i + 1600));
      }
    } else {
      chunk += part;
    }
  }

  if (chunk.trim()) chunks.push(chunk.trim());

  return chunks;
}



export function useSpeechOutput(lang: Lang) {
  const synthesize = useServerFn(synthesizeSpeech);

  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const audio = useRef<HTMLAudioElement | null>(null);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const generation = useRef(0);
  const last = useRef("");
  const cache = useRef(new Map<string, string>());

  const stop = useCallback(() => {
    generation.current += 1;

    if (audio.current) {
      audio.current.pause();
      audio.current.onended = null;
      audio.current.onerror = null;
      audio.current = null;
    }

    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    utterance.current = null;
    setSpeaking(false);
    setPaused(false);
    setLoading(false);
  }, []);

  const speak = useCallback((text: string) => {
    stop();
    last.current = text;
    setError(false);

    const token = generation.current;
    const chunks = speechChunks(text);

    const browserSpeak = (index: number) => {
      if (token !== generation.current) return;

      const chunk = chunks[index];

      if (!chunk) {
        setSpeaking(false);
        setPaused(false);
        setLoading(false);
        return;
      }

      if (
        typeof window === "undefined" ||
        !("speechSynthesis" in window)
      ) {
        setError(true);
        setSpeaking(false);
        setLoading(false);
        return;
      }

      const speech = new SpeechSynthesisUtterance(chunk);
      speech.lang = lang === "ta" ? "ta-IN" : "en-IN";
      speech.rate = 1;
      speech.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find((voice) =>
        voice.lang.toLowerCase().startsWith(
          lang === "ta" ? "ta" : "en"
        )
      );

      if (preferredVoice) speech.voice = preferredVoice;

      speech.onstart = () => {
        if (token !== generation.current) return;
        setSpeaking(true);
        setPaused(false);
        setLoading(false);
      };

      speech.onend = () => {
        if (token === generation.current) {
          browserSpeak(index + 1);
        }
      };

      speech.onerror = (event) => {
        if (
          token === generation.current &&
          event.error !== "canceled" &&
          event.error !== "interrupted"
        ) {
          setError(true);
          setSpeaking(false);
          setLoading(false);
        }
      };

      utterance.current = speech;
      window.speechSynthesis.speak(speech);
    };

    const play = async (index: number): Promise<void> => {
      if (token !== generation.current) return;

      const chunk = chunks[index];

      if (!chunk) {
        setSpeaking(false);
        setPaused(false);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        const key = `${lang}:${chunk}`;
        let source = cache.current.get(key);

        if (!source) {
          const result = await synthesize({
            data: { text: chunk, lang },
          });

          if (!result.ok) throw new Error("Gemini TTS unavailable");

          source = result.audio;
          cache.current.set(key, source);

          if (cache.current.size > 40) {
            const first = cache.current.keys().next().value;
            if (first) cache.current.delete(first);
          }
        }

        if (token !== generation.current) return;

        const player = new Audio(source);
        audio.current = player;

        player.onended = () => {
          void play(index + 1);
        };

        player.onerror = () => {
          if (token === generation.current) {
            console.warn("Gemini audio playback failed. Using browser voice.");
            audio.current = null;
            browserSpeak(index);
          }
        };

        await player.play();

        if (token === generation.current) {
          setLoading(false);
          setSpeaking(true);
          setPaused(false);
        }
      } catch (err) {
        console.warn("Gemini TTS failed. Using browser voice.", err);

        if (token === generation.current) {
          browserSpeak(index);
        }
      }
    };

    void play(0);
  }, [lang, stop, synthesize]);

  useEffect(() => () => stop(), [stop]);

  useEffect(() => {
    stop();
  }, [lang, stop]);

  return {
    speaking,
    paused,
    loading,
    error,
    supported:
      typeof window !== "undefined" &&
      ("speechSynthesis" in window || typeof Audio !== "undefined"),
    speak,
    stop,
    pause: () => {
      if (audio.current && !audio.current.paused) {
        audio.current.pause();
        setPaused(true);
      } else if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        setPaused(true);
      }
    },
    resume: () => {
      if (audio.current?.paused) {
        void audio.current.play()
          .then(() => setPaused(false))
          .catch(() => setError(true));
      } else if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setPaused(false);
      }
    },
    replay: () => {
      if (last.current) speak(last.current);
    },
  };
}
