import type { Metadata } from "next";
import { Cinzel, Great_Vibes, Cormorant_Garamond, Amiri } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
  style: ["normal", "italic"],
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wedding-invite-aamirindi.vercel.app"),
  title: "Asifa & Mohsin — Wedding Invitation",
  description:
    "You are cordially invited to celebrate the wedding of Asifa Mohd Yasin Indi and Mohsin Khan on December 18, 2026.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: "/logo.png",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Asifa & Mohsin — Wedding Invitation",
    description:
      "You are cordially invited to celebrate the wedding of Asifa Mohd Yasin Indi and Mohsin Khan.",
    images: ["/logo.png"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cinzel.variable} ${greatVibes.variable} ${cormorant.variable} ${amiri.variable} ${cormorant.className} bg-invite-dark-bg antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
