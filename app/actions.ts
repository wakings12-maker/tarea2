"use server";

export type ContactState = { success: boolean; message: string };

export async function contactSupportAction(
  _previousState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const email = String(formData.get("email") ?? "").trim();
  const details = String(formData.get("details") ?? "").trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: "Introduce un correo electrónico válido." };
  }
  if (details.length < 10) {
    return { success: false, message: "Describe el problema con al menos 10 caracteres." };
  }

  // Demo: aquí puedes guardar el caso en una base de datos o enviarlo a tu help desk.
  console.info("[DEMO] Solicitud de soporte recibida:", { email, details });
  return { success: true, message: "Solicitud recibida. Un técnico podrá contactarte pronto (modo demo)." };
}
