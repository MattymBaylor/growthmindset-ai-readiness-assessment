import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Enterprise AI Readiness Assessment | growthmindset.ai",
  description: "Assess enterprise AI readiness across strategy, data, processes, governance, people, and technology—and receive a prioritized roadmap.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon-32.png",
    shortcut: "/favicon-32.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
