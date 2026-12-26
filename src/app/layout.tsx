import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingConcierge } from "@/components/sections/floating-concierge";
import { MotionProvider } from "@/components/motion/motion-provider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PG Hub — Girls PG in Rohini & Boys PG in Rani Bagh, Delhi",
    template: "%s | PG Hub",
  },
  description:
    "Bright, airy Girls PG in Rohini and Boys PG in Rani Bagh, Delhi. Ghar jaisa khana, high-speed Wi-Fi, daily maid service, CCTV security and 24/7 availability.",
  keywords: [
    "Girls PG Rohini",
    "Boys PG Rani Bagh",
    "PG in Delhi",
    "PG with homemade food",
    "PG Hub",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F5FAFE] text-[#0E1418] font-sans antialiased overflow-x-clip">
        <MotionProvider>
          <Navbar />
          <div className="min-h-screen w-full max-w-full overflow-x-clip">
            {children}
          </div>
          <Footer />
          <FloatingConcierge />
          <Toaster
            position="bottom-left"
            toastOptions={{
              style: {
                background: "#0E1418",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: "999px",
              },
            }}
          />
        </MotionProvider>
      </body>
    </html>
  );
}
