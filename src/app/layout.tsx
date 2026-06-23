import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair" 
});

const dmSans = DM_Sans({ 
  subsets: ["latin"], 
  variable: "--font-dm-sans" 
});

export const metadata: Metadata = {
  title: "Hetansh Shah | Cloud & DevOps Engineer",
  description: "Portfolio of Hetansh Shah, a Cloud & DevOps Engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${dmSans.variable} font-body bg-background text-primary antialiased selection:bg-accent selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
