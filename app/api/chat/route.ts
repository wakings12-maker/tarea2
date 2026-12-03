
import { NextResponse } from "next/server";
import { AI_MODEL, getOpenAIClient } from "@/lib/ai";

export const runtime = "nodejs";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("messages" in body) ||
      !Array.isArray(body.messages)
    ) {
      return NextResponse.json(
        { error: "Formato de mensajes inválido." },
        { status: 400 }
      );
    }

    const messages = body.messages as ChatMessage[];

    if (
      messages.length === 0 ||
      messages.length > 20 ||
      messages.some(
        (message) =>
          !message ||
          !["user", "assistant"].includes(message.role) ||
          typeof message.content !== "string" ||
          message.content.trim().length === 0 ||
          message.content.length > 5000
      )
    ) {
      return NextResponse.json(
        { error: "Los mensajes no son válidos." },
        { status: 400 }
      );
    }

    const openai = getOpenAIClient();

    const response = await openai.responses.create({
      model: AI_MODEL,
      instructions: `
        Eres un asistente profesional de soporte técnico.
        Responde siempre en español.
        Explica las soluciones paso a paso.
        Utiliza un lenguaje claro y sencillo.
        Nunca solicites contraseñas ni datos sensibles.
      `,
      input: messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
    });

    return NextResponse.json({
      message: response.output_text,
    });

  } catch (error) {
    console.error("Error en API de chat:", error);

    return NextResponse.json(
      {
        error:
          "No fue posible obtener una respuesta. Inténtalo nuevamente.",
      },
      { status: 502 }
    );
  }
}
