
import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { transcribeSpeech } from "@/lib/assistant.functions";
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
        if (event.data.size > 0) chunks.push(event.data);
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
          if (active.current) setError("failed");
        } finally {
          if (active.current) setTranscribing(false);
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
  const sentences = text.match(/[^.!?\n]+[.!?\n]*/g) ?? [text];
  const chunks: string[] = [];
  let current = "";

  for (const sentence of sentences) {
    const words = sentence.trim().split(/\s+/);

    for (const word of words) {
      if (current.length + word.length + 1 > 250 && current) {
        chunks.push(current.trim());
        current = "";
      }

      current += (current ? " " : "") + word;
    }

    if (current.trim()) {
      chunks.push(current.trim());
      current = "";
    }
  }

  return chunks;
}

export function useSpeechOutput(lang: Lang) {
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const generation = useRef(0);
  const last = useRef("");

  const stop = useCallback(() => {
    generation.current += 1;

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

    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      setError(true);
      return;
    }

    const token = generation.current;
    const chunks = speechChunks(text);

    if (!chunks.length) return;

    const voices = window.speechSynthesis.getVoices();

    const preferredVoice =
      lang === "ta"
        ? voices.find((voice) =>
            voice.lang.toLowerCase() === "ta-in",
          ) ||
          voices.find((voice) =>
            voice.lang.toLowerCase().startsWith("ta"),
          )
        : voices.find((voice) =>
            voice.lang.toLowerCase() === "en-in",
          ) ||
          voices.find((voice) =>
            voice.lang.toLowerCase().startsWith("en"),
          );

    const speakChunk = (index: number) => {
      if (token !== generation.current) return;

      if (index >= chunks.length) {
        setSpeaking(false);
        setPaused(false);
        setLoading(false);
        utterance.current = null;
        return;
      }

      const speech = new SpeechSynthesisUtterance(chunks[index]);

      speech.lang = lang === "ta" ? "ta-IN" : "en-IN";
      speech.rate = 1;
      speech.pitch = 1;

      if (preferredVoice) speech.voice = preferredVoice;

      speech.onstart = () => {
        if (token !== generation.current) return;
        setSpeaking(true);
        setPaused(false);
        setLoading(false);
      };

      speech.onend = () => {
        if (token === generation.current) speakChunk(index + 1);
      };

      speech.onerror = (event) => {
        if (
          token === generation.current &&
          event.error !== "canceled" &&
          event.error !== "interrupted"
        ) {
          setError(true);
          setSpeaking(false);
          setPaused(false);
          setLoading(false);
        }
      };

      utterance.current = speech;
      window.speechSynthesis.speak(speech);
    };

    setLoading(true);
    speakChunk(0);
  }, [lang, stop]);

  useEffect(() => {
    stop();
  }, [lang, stop]);

  useEffect(() => () => stop(), [stop]);

  return {
    speaking,
    paused,
    loading,
    error,
    supported:
      typeof window !== "undefined" &&
      "speechSynthesis" in window,
    speak,
    stop,
    pause: () => {
      if (window.speechSynthesis?.speaking) {
        window.speechSynthesis.pause();
        setPaused(true);
      }
    },
    resume: () => {
      if (window.speechSynthesis?.paused) {
        window.speechSynthesis.resume();
        setPaused(false);
      }
    },
    replay: () => {
      if (last.current) speak(last.current);
    },
  };
}
