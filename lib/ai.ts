
import "server-only";

import OpenAI from "openai";

let client: OpenAI | null = null;

export function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "No se ha configurado OPENAI_API_KEY."
    );
  }

  if (!client) {
    client = new OpenAI({ apiKey });
  }

  return client;
}

export const AI_MODEL =
  process.env.OPENAI_MODEL || "gpt-6-luna";
