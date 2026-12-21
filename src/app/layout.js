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

const description = "Mohd Sameer, software engineer in Bangalore. I build React / Next.js apps and AI systems: LangGraph agents, RAG pipelines and MCP assistants on AWS.";

export const metadata = {
  metadataBase: new URL("https://sameer3134-portfolio-nextjs.vercel.app"),
  title: "Mohd Sameer | Full-Stack, Cloud & AI Engineer",
  description,
  icons: { icon: "/assets/profile.jpg" },
  openGraph: {
    title: "Mohd Sameer | Full-Stack, Cloud & AI Engineer",
    description,
    url: "/",
    type: "website",
    images: [{ url: "/assets/profile.jpg", alt: "Mohd Sameer" }],
  },
  twitter: { card: "summary", images: ["/assets/profile.jpg"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
