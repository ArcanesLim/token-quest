import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Le titre de l'onglet est rendu par components/TokenQuest.tsx, dans la langue choisie.
export const metadata: Metadata = {
  description: "A multiple-choice game to sharpen your understanding of AI, code and AI workflows.",
  // Jeu à usage personnel : pas d'indexation par les moteurs de recherche.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-clip bg-slate-950 font-sans text-slate-100">{children}</body>
    </html>
  );
}
