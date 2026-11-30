import type { Metadata, Viewport } from "next";
import Cabecalho from "@/components/Cabecalho";
import { usuarioAtual } from "@/lib/auth";
import { PAPEIS } from "@/lib/constantes";
import { pode } from "@/lib/permissoes";
import { EMPRESA } from "@/lib/empresa";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--fonte-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${EMPRESA.sistema} — Gestão de Equipamentos`,
  description: "Controle interno de equipamentos eletrônicos em manutenção",
  appleWebApp: { capable: true, title: EMPRESA.sistema, statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f172a",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const u = await usuarioAtual();
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>
        <Cabecalho
          nomeSistema={EMPRESA.sistema}
          usuario={u ? { nome: u.nome, papel: PAPEIS[u.papel].label } : null}
          podeEntrada={!!u && pode(u.papel, "registrarEntrada")}
          podeUsuarios={!!u && pode(u.papel, "usuarios")}
        />
        <main>{children}</main>
      </body>
    </html>
  );
}
