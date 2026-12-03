import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechSupport AI | Asistente técnico de Waldo",
  description: "Asistente web de soporte técnico con respuestas de demostración.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
