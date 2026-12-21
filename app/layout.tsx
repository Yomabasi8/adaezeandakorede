import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const script = Pinyon_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const sans = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Adaeze & Akorede · 20.02.2027",
  description:
    "Adaeze & Akorede are getting married on Saturday, 20 February 2027. #AandKForever",
  openGraph: {
    title: "Adaeze & Akorede · 20.02.2027",
    description: "Tap to open our invitation. #AandKForever",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Two hands reaching for each other at sunset, an engagement ring on her finger" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#F3E4CB",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${script.variable} ${sans.variable} antialiased`}
    >
      <body>
        <noscript>
          <style>{`.envelope{display:none!important}.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
