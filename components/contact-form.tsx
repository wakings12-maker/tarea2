"use client";

import { useActionState } from "react";
import { contactSupportAction, type ContactState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

const initialState: ContactState = { success: false, message: "" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(contactSupportAction, initialState);
  return (
    <form action={formAction} className="space-y-3">
      <div>
        <label htmlFor="support-email" className="mb-1.5 block text-xs font-semibold text-slate-600">Correo electrónico</label>
        <Input id="support-email" name="email" type="email" autoComplete="email" placeholder="tu@empresa.com" required />
      </div>
      <div>
        <label htmlFor="support-details" className="mb-1.5 block text-xs font-semibold text-slate-600">¿Qué está ocurriendo?</label>
        <Textarea id="support-details" name="details" placeholder="Describe brevemente el problema..." minLength={10} required />
      </div>
      {state.message && <p role="status" aria-live="polite" className={`text-xs ${state.success ? "text-emerald-700" : "text-rose-600"}`}>{state.message}</p>}
      <Button type="submit" className="w-full" disabled={pending}>
        <Send size={15} /> {pending ? "Enviando..." : "Enviar solicitud"}
      </Button>
      <p className="text-[11px] leading-relaxed text-slate-400">Formulario de demostración. No se envían correos ni se crea un ticket real.</p>
    </form>
  );
}
