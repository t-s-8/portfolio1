import { Instrument_Serif, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import SmoothScroll from "@/components/shared/SmoothScroll";
import LoadingScreen from "@/components/ui/LoadingScreen";

const displayFont = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
});

const textFont = Instrument_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-text-face",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-nine-flame-ovm12d8pmm.vercel.app"
  ),
  title: "Tushar Salampuria",
  description: "Six projects, five live. Computer science student at Manipal University Jaipur.",
  openGraph: {
    title: "Tushar Salampuria",
    description: "Six projects, five live. Computer science student at Manipal University Jaipur.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport = {
  colorScheme: "dark",
  themeColor: "#0B0908",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${textFont.variable} ${monoFont.variable} antialiased`}
    >
      <head>
        <noscript>
          <style>{`[data-loader-overlay]{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-[100svh] flex flex-col bg-ink-950 text-paper-2">
        <SmoothScroll>
          <LoadingScreen />
          <ScrollProgress />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
