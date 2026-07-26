import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "恩景堂網上崇拜｜2026年7月26日",
  description: "基督教協基會恩景堂網上主日崇拜",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-HK">
      <body>{children}</body>
    </html>
  );
}
