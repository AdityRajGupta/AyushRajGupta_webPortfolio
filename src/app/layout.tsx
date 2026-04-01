import type { Metadata } from "next";
import { Outfit, DM_Mono, Bebas_Neue, Lora } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "600", "800", "900"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["400", "500"],
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-bebas",
  weight: "400",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Ayush Raj Gupta — GenAI Backend Developer | FinTech ",
  description:
    "Oracle Software Developer with Expertise in Java, Data Science, and Machine Learning. Building scalable solutions in fintech, security, and data-driven decision-making.",
  keywords: [
    "Ayush Raj Gupta",
    "GenAI Backend Developer",
    "AI and ML Enthusiast",
    "Oracle Developer",
    "Banking System Developer",
    "FinTech",
  ],
  openGraph: {
    title: "Ayush Raj Gupta — The GenAI Mind You Need",
    description:
      "GenAI Backend Developer · Oracle · Building FinTech Systems",
    type: "website",
    images: [{ url: "/logo.svg" }],
  },
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme') || 'dark';
                document.documentElement.setAttribute('data-theme', theme);
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${outfit.variable} ${dmMono.variable} ${bebasNeue.variable} ${lora.variable} antialiased`}
        style={{ fontFamily: "var(--font-outfit)" }}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
