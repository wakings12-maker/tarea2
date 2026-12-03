"use client";

import { Headphones, MessageSquare, Plus, Settings, LifeBuoy, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Conversation = { id: string; title: string; active?: boolean };
type ChatSidebarProps = { conversations: Conversation[]; onNewChat: () => void; onSelect: (id: string) => void; mobileOpen: boolean; onClose: () => void };

export function ChatSidebar({ conversations, onNewChat, onSelect, mobileOpen, onClose }: ChatSidebarProps) {
  return (
    <>
      {mobileOpen && <button aria-label="Cerrar menú" onClick={onClose} className="fixed inset-0 z-30 bg-slate-950/30 md:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col border-r border-slate-200 bg-white p-4 transition-transform md:static md:z-auto md:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-8 flex items-center justify-between px-1">
          <div className="flex items-center gap-3"><div className="flex size-10 items-center justify-center rounded-2xl bg-blue-600 text-white"><Headphones size={21}/></div><div><p className="font-bold tracking-tight">TechSupport <span className="text-blue-600">AI</span></p><p className="text-[11px] text-slate-400">Centro de asistencia</p></div></div>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={onClose} aria-label="Cerrar menú"><X size={18}/></Button>
        </div>
        <Button onClick={onNewChat} className="mb-7 w-full justify-start"><Plus size={17}/> Nueva conversación</Button>
        <div className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Conversaciones recientes</div>
        <nav aria-label="Historial de conversaciones" className="flex-1 space-y-1 overflow-y-auto">
          {conversations.map((item) => <button key={item.id} onClick={() => { onSelect(item.id); onClose(); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${item.active ? "bg-blue-50 font-medium text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}><MessageSquare size={16} className="shrink-0"/><span className="truncate">{item.title}</span></button>)}
        </nav>
        <div className="mt-5 rounded-2xl bg-slate-50 p-3.5"><div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"><LifeBuoy size={16}/> ¿Necesitas ayuda?</div><p className="mb-3 text-xs leading-relaxed text-slate-500">Envía una solicitud para que nuestro equipo pueda asistirte.</p><a href="#contacto" onClick={onClose} className="text-xs font-semibold text-blue-600 hover:underline">Contactar soporte →</a></div>
        <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500"><Settings size={15}/> Preferencias <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700">Demo</span></div>
      </aside>
    </>
  );
}
