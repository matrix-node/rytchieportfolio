import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Richard Gichuki Macharia — DevOps, AI Evaluation & Linux",
  description:
    "Richard Gichuki Macharia is a Nakuru-based Computer Science student, Ubuntu-certified Linux enthusiast, AI evaluator, and digital literacy educator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script src="/site-interactions.js" defer />
      </head>
      <body>{children}</body>
    </html>
  );
}
