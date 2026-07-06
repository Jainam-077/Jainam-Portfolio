import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jainam Prajapati — AI Developer",
  description:
    "Portfolio of Jainam Prajapati, an aspiring AI developer building intelligent applications with machine learning, generative AI, and automation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
