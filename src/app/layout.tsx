import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "Khalid Lakbuichy | AI Engineer",
  description: "AI Engineer specializing in Autonomous Agents & RAG. Building scalable, high-performance AI solutions with 4+ years of Systems Engineering experience.",
  keywords: ["AI Engineer", "Autonomous Agents", "RAG", "LangChain", "Python", "Machine Learning"],
  authors: [{ name: "Khalid Lakbuichy" }],
  openGraph: {
    title: "Khalid Lakbuichy | AI Engineer",
    description: "AI Engineer specializing in Autonomous Agents & RAG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
