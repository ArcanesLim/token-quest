import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Archivo_Narrow, Geist } from "next/font/google";
import "./globals.css";

// Texte courant.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Titres : capitales condensées, très grandes.
const archivoNarrow = Archivo_Narrow({
  variable: "--font-archivo-narrow",
  subsets: ["latin"],
  weight: "700",
});

// Le titre de l'onglet est rendu par components/TokenQuest.tsx, dans la langue choisie.
export const metadata: Metadata = {
  description: "A multiple-choice game to sharpen your understanding of AI, code and AI workflows.",
  // Jeu à usage personnel : pas d'indexation par les moteurs de recherche.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${archivoNarrow.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-clip bg-paper font-sans text-ink">
        {children}
        {/* Mesure des visites sans cookie (Vercel Web Analytics). N'envoie rien tant que Vercel Analytics n'est pas activé dans le projet. */}
        <Analytics />
      </body>
    </html>
  );
}
