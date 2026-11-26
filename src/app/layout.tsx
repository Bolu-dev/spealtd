import type { Metadata } from "next";
// import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { Figtree, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SpeaLtd | Custom dresses, bedsheets and curtains",
    template: "%s | SpeaLtd",
  },
  description:
    "SpeaLtd makes custom dresses and bedsheets and sells curtains. Browse our work and order on WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${playfair.variable} h-full antialiased flex min-h-screen flex-col`}
    >
      <body className="min-h-full flex flex-col font-sans bg-night text-cream">
        <Header />
        <div className="flex-1">{children}</div>

        <Footer />
      </body>
    </html>
  );
}
