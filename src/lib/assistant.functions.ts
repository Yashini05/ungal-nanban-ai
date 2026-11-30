
import { GoogleGenAI } from "@google/genai";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  assistantInstructions,
  allowedSchemeIds,
} from "./assistant-context";
import { guidedAssistant } from "./assistant";
import { getScheme, searchSchemes, schemes } from "./schemes";
import { verifiedOfficialUrl } from "./scheme-trust";

const category = z.enum([
  "students",
  "investment",
  "business",
  "singleParent",
  "farmers",
]);

const language = z.enum(["en", "ta"]);

const requestSchema = z.object({
  category,
  lang: language,
  schemeId: z.string().max(80).optional(),
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      text: z.string().max(6000),
    }),
  ).min(1).max(60),
  image: z.string()
    .max(5_600_000)
    .regex(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/)
    .optional(),
});

const replySchema = z.object({
  text: z.string().min(1),
  schemeIds: z.array(z.string()),
});

let aiClient: GoogleGenAI | undefined;

function getAI(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        apiVersion: "v1beta",
      },
    });
  }

  return aiClient;
}

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error !== "object" || error === null) {
    return undefined;
  }

  const value = error as {
    status?: unknown;
    statusCode?: unknown;
    code?: unknown;
  };

  if (typeof value.status === "number") return value.status;
  if (typeof value.statusCode === "number") return value.statusCode;
  if (typeof value.code === "number") return value.code;

  return undefined;
}

async function withRetry<T>(
  operation: () => Promise<T>,
  attempts = 2,
): Promise<T> {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      const status = getErrorStatus(error);

      const temporary =
        status === 429 ||
        status === 500 ||
        status === 502 ||
        status === 503 ||
        status === 504;

      if (!temporary || attempt === attempts) {
        throw error;
      }

      await new Promise((resolve) => setTimeout(resolve, 700));
    }
  }

  throw new Error("AI request failed");
}

// AI scheme assistance with a question-first profile flow.
export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((input) => requestSchema.parse(input))
  .handler(async ({ data }) => {
    try {
      const userMessages = data.messages.filter(
        (message) => message.role === "user",
      );

      const latestUserMessage =
        userMessages[userMessages.length - 1]?.text ?? "";

      if (!data.schemeId) {
        const questionStep = Math.max(0, userMessages.length - 1);

        const guidedReply = guidedAssistant.reply({
          category: data.category,
          lang: data.lang,
          step: questionStep,
          userText: latestUserMessage,
        });

        if (!guidedReply.showResults) {
          return {
            ok: true as const,
            text: guidedReply.text,
            schemeIds: [],
          };
        }
      }

      const ai = getAI();

      const recentUserQuery = userMessages
        .slice(-6)
        .map((message) => message.text)
        .join(" ");

      const matchedSchemes = data.schemeId
        ? []
        : searchSchemes(
            recentUserQuery,
            data.category,
          ).slice(0, 4);

      const candidateIds = data.schemeId
        ? [data.schemeId]
        : matchedSchemes.length > 0
          ? matchedSchemes.map((scheme) => scheme.id)
          : schemes
              .filter((scheme) => scheme.category === data.category)
              .map((scheme) => scheme.id);

      const instructions = assistantInstructions(
        data.category,
        data.lang,
        data.schemeId,
        recentUserQuery,
      );

      const contents = data.messages.map((message) => ({
        role: message.role === "assistant"
          ? "model" as const
          : "user" as const,
        parts: [{ text: message.text }],
      }));

      if (data.image) {
        const commaIndex = data.image.indexOf(",");
        const mimeType = data.image.slice(
          5,
          data.image.indexOf(";"),
        );
        const base64 = data.image.slice(commaIndex + 1);

        contents.push({
          role: "user" as const,
          parts: [
            {
              text: "Explain the attached redacted application screenshot in the selected scheme context. Do not assume information that is not visible.",
            },
            {
              inlineData: {
                mimeType,
                data: base64,
              },
            },
          ],
        });
      }

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-3.5-flash-lite",
          contents,
          config: {
            systemInstruction: instructions,
            responseMimeType: "application/json",
            responseJsonSchema: {
              type: "OBJECT",
              properties: {
                text: {
                  type: "STRING",
                },
                schemeIds: {
                  type: "ARRAY",
                  items: {
                    type: "STRING",
                  },
                },
              },
              required: ["text", "schemeIds"],
              propertyOrdering: ["text", "schemeIds"],
            },
          },
        }),
      );

      if (!response.text) {
        return {
          ok: false as const,
          error: "incomplete",
        };
      }

      const reply = replySchema.parse(
        JSON.parse(response.text),
      );

      return {
        ok: true as const,
        text: reply.text,
        schemeIds: allowedSchemeIds(
          data.category,
          reply.schemeIds.filter((id) =>
            candidateIds.includes(id),
          ),
          data.schemeId,
        ),
      };
    } catch (error) {
      const status = getErrorStatus(error);

      console.error("Gemini assistance failed:", {
        status,
        message:
          error instanceof Error
            ? error.message
            : "Unknown error",
      });

      return {
        ok: false as const,
        error: status === 429 ? "busy" : "unavailable",
      };
    }
  });

// Text-to-speech
export const synthesizeSpeech = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z.object({
      text: z.string().min(1).max(2000),
      lang: language,
    }).parse(input),
  )
  .handler(async ({ data }) => {
    try {
      const ai = getAI();

      const speechInstruction =
        data.lang === "ta"
          ? "Speak naturally in Tamil. Read only the text provided in the next message. Never speak these instructions."
          : "Speak naturally in a clear Indian English accent. Read only the text provided in the next message. Never speak these instructions.";

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-3.8-flash-tts",
          contents: [
            {
              role: "user",
              parts: [
                { text: speechInstruction },
                { text: data.text },
              ],
            },
          ],
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: "Kore",
                },
              },
            },
          },
        }),
      );

      const audioPart =
        response.candidates?.[0]?.content?.parts?.find(
          (part) => part.inlineData?.data,
        );

      if (!audioPart?.inlineData?.data) {
        return {
          ok: false as const,
          error: "incomplete",
        };
      }

      const mimeType =
        audioPart.inlineData.mimeType || "audio/wav";

      return {
        ok: true as const,
        audio: `data:${mimeType};base64,${audioPart.inlineData.data}`,
      };
    } catch (error) {
      console.error("Speech synthesis failed:", error);

      return {
        ok: false as const,
        error: "unavailable",
      };
    }
  });

// Speech-to-text
export const transcribeSpeech = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z.object({
      audio: z.string().min(1).max(10_000_000),
      mimeType: z.string().min(1).max(100),
      lang: language,
    }).parse(input),
  )
  .handler(async ({ data }) => {
    try {
      const ai = getAI();

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-3.5-transcribe",
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Transcribe this audio accurately. The speaker may use ${
                    data.lang === "ta"
                      ? "Tamil, Tanglish or mixed Tamil-English"
                      : "English or mixed Tamil-English"
                  }. Return only the spoken words.`,
                },
                {
                  inlineData: {
                    mimeType: data.mimeType,
                    data: data.audio,
                  },
                },
              ],
            },
          ],
        }),
      );

      const transcript = response.text?.trim();

      if (!transcript) {
        return {
          ok: false as const,
          error: "incomplete",
        };
      }

      return {
        ok: true as const,
        text: transcript,
      };
    } catch (error) {
      console.error("Speech transcription failed:", error);

      return {
        ok: false as const,
        error: "unavailable",
      };
    }
  });

// Check a curated official scheme link.
export const checkOfficialLink = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z.object({
      schemeId: z.string().min(1).max(80),
    }).parse(input),
  )
  .handler(async ({ data }) => {
    const scheme = getScheme(data.schemeId);

    if (!scheme) {
      return {
        ok: false as const,
        error: "not_found",
      };
    }

    const url = verifiedOfficialUrl(scheme);

    if (!url) {
      return {
        ok: false as const,
        error: "unverified",
      };
    }

    try {
      const response = await fetch(url, {
        method: "HEAD",
        redirect: "follow",
        signal: AbortSignal.timeout(8000),
      });

      return {
        ok: response.ok,
        status: response.status,
        url,
      };
    } catch {
      return {
        ok: false as const,
        error: "unavailable",
      };
    }
  });
