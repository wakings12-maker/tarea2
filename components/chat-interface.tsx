"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUp, LifeBuoy, Menu, Sparkles, Wifi, Monitor, Printer, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChatMessage, type ChatMessageData } from "@/components/chat-message";
import { ChatSidebar, type Conversation } from "@/components/chat-sidebar";

const initialMessages: ChatMessageData[] = [
  { id: "welcome", role: "assistant", content: "¡Hola! Soy tu asistente de soporte técnico. Estoy aquí para ayudarte a resolver problemas con tus dispositivos, programas y conexiones.\n\n¿En qué puedo ayudarte hoy?", time: "Ahora" }
];

const demoReplies = [
  { keywords: ["wifi", "internet", "conexión", "conexion", "red"], answer: "Vamos a revisar tu conexión:\n\n1. Comprueba que el Wi-Fi esté activado y que el modo avión esté desactivado.\n2. Reinicia el router: desconéctalo durante 30 segundos y vuelve a conectarlo.\n3. Olvida la red Wi-Fi en tu dispositivo y vuelve a conectarte.\n\n¿Puedes confirmar si otros dispositivos tienen Internet?" },
  { keywords: ["windows", "pantalla", "lento", "computadora", "ordenador", "pc"], answer: "Podemos empezar con un diagnóstico básico:\n\n1. Reinicia el equipo si lleva mucho tiempo encendido.\n2. Abre el Administrador de tareas (Ctrl + Shift + Esc) y revisa el uso de CPU y memoria.\n3. Comprueba si hay actualizaciones pendientes.\n\n¿Me dices qué versión de Windows utilizas y qué síntoma observas?" },
  { keywords: ["impresora", "imprimir", "impresión", "impresion"], answer: "Para solucionar problemas de impresión, prueba lo siguiente:\n\n1. Verifica que la impresora esté encendida y sin luces de error.\n2. Comprueba el papel, la tinta o el tóner.\n3. Confirma que el equipo y la impresora estén en la misma red.\n4. Revisa la cola de impresión y elimina trabajos bloqueados.\n\n¿La impresora se conecta por Wi-Fi o por cable USB?" },
  { keywords: ["contraseña", "password", "cuenta", "acceso"], answer: "Por seguridad, nunca compartas tu contraseña por este chat. Si no puedes acceder a una cuenta, utiliza la opción oficial «Olvidé mi contraseña», verifica que estés en el sitio correcto y activa la autenticación en dos pasos cuando esté disponible. ¿De qué servicio o sistema necesitas recuperar el acceso?" }
];



function getDemoReply(message: string) {
  const normalized = message.toLowerCase();
  const match = demoReplies.find((item) => item.keywords.some((word) => normalized.includes(word)));
  return match?.answer ?? "Gracias por explicar el problema. Para orientarte mejor, necesito un poco más de información:\n\n• ¿Qué dispositivo o sistema operativo utilizas?\n• ¿Cuándo comenzó a ocurrir?\n• ¿Aparece algún mensaje o código de error?\n\nCon esos datos podremos avanzar paso a paso. (Respuesta de demostración)";
}

function currentTime() {
  return new Intl.DateTimeFormat("es", { hour: "2-digit", minute: "2-digit" }).format(new Date());
}

export function ChatInterface() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
  null
);
  const [messages, setMessages] = useState<ChatMessageData[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [conversationTitle, setConversationTitle] = useState("Nueva conversación");
  const [conversations] = useState<Conversation[]>([
    { id: "wifi", title: "Problemas de conexión" },
    { id: "windows", title: "Rendimiento de Windows" },
    { id: "printer", title: "Impresora sin conexión" }
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  
async function sendMessage(value = draft) {
  const content = value.trim();

  if (!content || loading) return;

  const userMessage: ChatMessageData = {
    id: crypto.randomUUID(),
    role: "user",
    content,
    time: currentTime(),
  };

  const history = [
    ...messages,
    userMessage,
  ];

  setMessages(history);
  setDraft("");
  setError(null);
  setLoading(true);

  if (messages.length === 1) {
    setConversationTitle(
      content.length > 27
        ? `${content.slice(0, 27)}…`
        : content
    );
  }

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: history.map(
          ({ role, content }) => ({
            role,
            content,
          })
        ),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || "Error al consultar el asistente."
      );
    }

    if (
      typeof data.message !== "string" ||
      !data.message.trim()
    ) {
      throw new Error(
        "El asistente devolvió una respuesta vacía."
      );
    }

    const assistantMessage: ChatMessageData = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: data.message,
      time: currentTime(),
    };

    setMessages((previous) => [
      ...previous,
      assistantMessage,
    ]);

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Ocurrió un error inesperado."
    );

  } finally {
    setLoading(false);
  }
}


  function startNewChat() {
    setMessages(initialMessages);
    setConversationTitle("Nueva conversación");
    setMobileOpen(false);
  }

  function selectConversation(id: string) {
    const selected = conversations.find((item) => item.id === id);
    if (!selected) return;
    setConversationTitle(selected.title);
    const content = id === "wifi" ? "Mi computadora no tiene conexión a Internet." : id === "windows" ? "Mi computadora con Windows está muy lenta." : "Mi impresora aparece sin conexión.";
    setMessages([
      { id: `${id}-intro`, role: "user", content, time: "10:42" },
      { id: `${id}-reply`, role: "assistant", content: getDemoReply(content), time: "10:43" }
    ]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage();
  }

  return (
    <div className="flex min-h-screen bg-[#f7f8fa]">
      <ChatSidebar conversations={conversations.map((item) => ({ ...item, active: item.title === conversationTitle }))} onNewChat={startNewChat} onSelect={selectConversation} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <main className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-200 bg-white/90 px-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(true)} aria-label="Abrir menú"><Menu size={20}/></Button>
            <div className="min-w-0"><h1 className="truncate text-sm font-bold text-slate-800">{conversationTitle}</h1><p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-400"><span className="size-1.5 rounded-full bg-emerald-500"/> Asistente disponible</p></div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[10px] font-semibold text-amber-700"><span className="size-1.5 rounded-full bg-amber-500"/> MODO DEMO</div>
        </header>

        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 sm:px-8">
          <section className="flex-1 py-8 sm:py-10" aria-label="Conversación" aria-live="polite">
            {messages.length === 1 && <div className="mb-9 text-center"><div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200"><Sparkles size={26}/></div><h2 className="text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">¿Cómo podemos ayudarte?</h2><p className="mt-2 text-sm text-slate-500">Describe tu problema técnico y encontraremos una solución juntos.</p></div>}
            <div className="space-y-7">{messages.map((message) => <ChatMessage key={message.id} message={message}/>)}</div>
            {loading && (<div role="status" aria-live="polite" className="mt-6 flex items-center gap-3 text-sm text-slate-500"><span className="size-2 animate-pulse rounded-full bg-blue-600" /> El asistente está pensando...</div>)}
            {error && (<div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"><p className="font-semibold"> No se pudo obtener una respuesta</p><p className="mt-1">{error}</p> <button type="button" onClick={() => setError(null)} className="mt-2 font-semibold underline"> Cerrar mensaje</button></div>)}
            <div ref={bottomRef}/>
          </section>

          {messages.length === 1 && <section className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Consultas frecuentes">
            <button onClick={() => sendMessage("No tengo conexión a Internet ni Wi-Fi")} className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-blue-200 hover:shadow-sm"><Wifi size={18} className="mb-3 text-blue-600"/><p className="text-sm font-semibold text-slate-700">Conexión a Internet</p><p className="mt-1 text-xs text-slate-400">Problemas de Wi-Fi o red</p></button>
            <button onClick={() => sendMessage("Mi computadora con Windows está muy lenta")} className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-blue-200 hover:shadow-sm"><Monitor size={18} className="mb-3 text-blue-600"/><p className="text-sm font-semibold text-slate-700">Equipo lento</p><p className="mt-1 text-xs text-slate-400">Rendimiento del sistema</p></button>
            <button onClick={() => sendMessage("Mi impresora no imprime")} className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-blue-200 hover:shadow-sm"><Printer size={18} className="mb-3 text-blue-600"/><p className="text-sm font-semibold text-slate-700">Impresoras</p><p className="mt-1 text-xs text-slate-400">Errores de impresión</p></button>
          </section>}

          <div className="sticky bottom-0 bg-[#f7f8fa] pb-4 pt-2">
            <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-100">
              <label htmlFor="chat-input" className="sr-only">Escribe tu consulta técnica</label>
              <Textarea id="chat-input" value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(); } }} placeholder="Escribe tu consulta técnica..." rows={2} className="min-h-14 resize-none border-0 shadow-none focus-visible:ring-0"/>
              <div className="flex items-center justify-between px-1 pb-1">
                <div className="flex items-center gap-2 text-[11px] text-slate-400"><ShieldCheck size={14}/> No compartas contraseñas ni datos sensibles.</div>
                <Button type="submit" size="icon" className="size-14 rounded-xl" disabled={!draft.trim()|| loading} aria-label="Enviar mensaje">{loading ? "Procesando..." : "Enviar"}<ArrowUp size={18}/></Button>
              </div>
            </form>
            <p className="mt-2 text-center text-[10px] text-slate-400">Las respuestas son simuladas y pueden no ser exactas. Verifica los pasos antes de aplicarlos.</p>
          </div>

          <section id="contacto" className="mb-10 mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-start gap-3"><div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><LifeBuoy size={19}/></div><div><h2 className="font-semibold text-slate-800">¿Necesitas atención personalizada?</h2><p className="mt-1 text-xs text-slate-500">Déjanos los detalles y registra una solicitud de soporte de prueba.</p></div></div>
            <ContactFormPlaceholder />
          </section>
        </div>
      </main>
    </div>
  );
}

import { ContactForm } from "@/components/contact-form";
function ContactFormPlaceholder() { return <ContactForm />; }
