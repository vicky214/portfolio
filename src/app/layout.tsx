import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vickykumar-mu.vercel.app"),
  title: "Vicky Kumar | Senior Software Engineer & Team Lead (6+ Years)",
  description:
    "Senior Software Engineer & Team Lead with 6+ years of experience architecting distributed systems, scaling real-time platforms (20k+ CCU), leading FinTech microservices pods, and building AI/RAG workflows.",
  keywords: [
    "Vicky Kumar",
    "Senior Software Engineer",
    "Team Lead",
    "Pod Lead",
    "Distributed Systems",
    "Microservices",
    "Node.js",
    "NestJS",
    "TypeScript",
    "React.js",
    "Next.js",
    "Apache Kafka",
    "RabbitMQ",
    "AWS",
    "Redis",
    "Socket.IO",
    "RAG",
    "Multi-Agent Systems",
  ],
  authors: [{ name: "Vicky Kumar" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#090d16] text-slate-100 antialiased selection:bg-cyan-500/20 selection:text-cyan-300">
        {children}
      </body>
    </html>
  );
}
