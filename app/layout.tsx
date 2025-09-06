import type { Metadata } from "next";
import { Inter, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap", // 👈 prevents runtime fetch
});

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-ibm-plex-serif",
  display: "swap", // 👈 prevents runtime fetch
});

export const metadata: Metadata = {
  title: "MyBankSaathi",
  description: "MyBankSaathi is a modern Banking platform for everyone",
  icons: {
    icon: "/icons/logo.svg", // 👈 added "/" so Next can resolve correctly
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${ibmPlexSerif.variable}`}>
        {children}
      </body>
    </html>
  );
}
