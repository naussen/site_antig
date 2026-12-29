import { getImageProps } from "next/image";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { headers } from "next/headers";
import { ThemeProvider } from "@/components/theme-provider";
import { resolveCookieTheme, resolveInitialTheme } from "@/lib/initial-theme";
import { SESSION_AWARE_REQUEST_HEADER } from "@/lib/public-request-paths.mjs";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/seo.mjs";
import { withSiteBasePath } from "@/lib/site-paths.mjs";
import "katex/dist/katex.min.css";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  applicationName: SITE_NAME,
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "education",
  title: {
    default: "PRO Concursos — Plataforma de Estudos para Concursos",
    template: "%s | PRO Concursos",
  },
  description:
    "Plataforma interativa para estudo de concursos com resumos estruturados, flashcards, mnemônicos e mapas mentais.",
  keywords: [
    "concurso público",
    "direito",
    "estudo",
    "flashcards",
    "resumo jurídico",
    "PRO Resumos",
    "PRO Concursos",
  ],
  icons: {
    icon: getImageProps({
      src: withSiteBasePath("/brand/pro-resumos-favicon.png"),
      alt: SITE_NAME,
      width: 32,
      height: 32,
    }).props.src,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const initialTheme =
    requestHeaders.get(SESSION_AWARE_REQUEST_HEADER) === "1"
      ? await resolveInitialTheme()
      : await resolveCookieTheme();

  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} h-full`}
      data-theme={initialTheme}
      suppressHydrationWarning
    >
      {/* O otimizador CSS ainda não reconhece ::highlight(); React 19 carrega a folha estática sem CSS inline. */}
      <link rel="stylesheet" href={withSiteBasePath("/study-highlights.css")} precedence="default" />
      <body className="min-h-full flex flex-col antialiased">
        <ThemeProvider initialTheme={initialTheme}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
