import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kushagra Singh — AI & Machine Learning Engineer",
  description:
    "Portfolio of Kushagra Singh — AI Engineer, Data Scientist, Data Analyst & MLOps Engineer specializing in LLMs, RAG, Agentic AI, Computer Vision, and production ML systems.",
  icons: {
    icon: "/assets/profile2.png",
  },
  openGraph: {
    title: "Kushagra Singh — AI & Machine Learning Engineer",
    description:
      "Building practical ML models, LLM workflows, Agentic AI, and production-ready data-driven systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans bg-obsidian-950 text-slate-50 antialiased selection:bg-violet-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
