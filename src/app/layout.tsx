import type { Metadata, Viewport } from "next";
import { EB_Garamond, Source_Sans_3, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AudioProvider } from "@/lib/audio/AudioProvider";
import { TransitionProvider } from "@/components/world/TransitionDirector";
import NavOverlayAuto from "@/components/world/NavOverlayAuto";
import ScrollToTop from "@/components/world/ScrollToTop";

const display = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio | c3bdol",
    template: "%s | c3bdol",
  },
  description:
    "A living, explorable Hollow Knight-inspired portfolio: ABDOL, junior penetration tester — web & API security. Unofficial fan work; all art, audio and text original.",
};

export const viewport: Viewport = {
  themeColor: "#0b0e12",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        {/* Professional View (master prompt §9): restore the saved preference
            before first paint so there is no animation flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(localStorage.getItem('hw-pro-view')==='1')document.documentElement.classList.add('pro-view')}catch(e){}",
          }}
        />
        <AudioProvider>
          <TransitionProvider>
            {children}
            <NavOverlayAuto />
            <ScrollToTop />
          </TransitionProvider>
        </AudioProvider>
      </body>
    </html>
  );
}
