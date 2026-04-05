import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StableClaw — Enterprise-Grade Stable AI Assistant | 企业级稳定版 AI 助手",
  description:
    "StableClaw: Enterprise-grade stable AI assistant based on OpenClaw. Supporting 20+ messaging channels, multiple AI models, and 85+ plugins. One-click installation, built for production.",
  keywords: [
    "StableClaw",
    "OpenClaw",
    "AI Assistant",
    "Enterprise AI",
    "Personal AI",
    "ChatBot",
    "Telegram",
    "Discord",
    "WeChat",
    "Claude",
    "GPT-4",
    "LLM",
  ],
  authors: [{ name: "ctz168" }],
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "StableClaw — Enterprise-Grade Stable AI Assistant",
    description:
      "Based on OpenClaw v2026.4.3, enhanced for enterprise stability. 20+ channels, multi-model, 85+ plugins.",
    siteName: "StableClaw",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StableClaw — Enterprise-Grade Stable AI Assistant",
    description:
      "Based on OpenClaw v2026.4.3, enhanced for enterprise stability. 20+ channels, multi-model, 85+ plugins.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
