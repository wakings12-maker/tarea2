import { Bot, User } from "lucide-react";

export type ChatMessageData = { id: string; role: "assistant" | "user"; content: string; time: string };
type ChatMessageProps = { message: ChatMessageData };

export function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.role === "assistant";
  return (
    <article className={`flex gap-3 ${isAssistant ? "items-start" : "flex-row-reverse items-start"}`} aria-label={isAssistant ? "Mensaje del asistente" : "Mensaje del usuario"}>
      <div className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${isAssistant ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"}`}>{isAssistant ? <Bot size={18}/> : <User size={18}/>}</div>
      <div className={`max-w-[min(82%,620px)] ${isAssistant ? "" : "text-right"}`}>
        <div className={`mb-1 flex items-center gap-2 text-xs font-semibold text-slate-500 ${isAssistant ? "" : "justify-end"}`}>{isAssistant ? "Asistente técnico" : "Tú"} <span className="font-normal text-slate-400">{message.time}</span></div>
        <div className={`whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-7 ${isAssistant ? "rounded-tl-md bg-white text-slate-700 shadow-sm ring-1 ring-slate-100" : "rounded-tr-md bg-blue-600 text-white"}`}>{message.content}</div>
      </div>
    </article>
  );
}
