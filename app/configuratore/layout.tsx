import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Configuratore Venere",
  description: "Componi la tua Venere: undici carrozzerie, cerchi, pinze, interni e scarichi, in tre viste fotografiche.",
};

export default function ConfiguratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
