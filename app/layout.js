import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import SmoothScroll from "@/components/shared/SmoothScroll";
import LoadingScreen from "@/components/ui/LoadingScreen";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://tusharsalampuria.com"),
  title: "Tushar Salampuria | Full Stack Developer",
  description:
    "Portfolio of Tushar Salampuria, a Computer Science student at Manipal University Jaipur passionate about AI, Full Stack Development, and building modern web experiences.",
  keywords: [
    "Tushar Salampuria",
    "Full Stack Developer",
    "Software Engineer Portfolio",
    "Manipal University Jaipur",
    "AI Developer",
    "React Developer",
    "Next.js Developer"
  ],
  authors: [{ name: "Tushar Salampuria" }],
  creator: "Tushar Salampuria",
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Tushar Salampuria | Full Stack Developer",
    description: "Portfolio of Tushar Salampuria, showcasing modern web builds, AI apps, and software engineering journey.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        <SmoothScroll>
          <LoadingScreen />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}