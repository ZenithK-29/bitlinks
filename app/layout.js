import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "BitLinks - your trusty URL shortener",
  description: "Bitlinks helps you shorten and manage your URLs with ease. Create custom short links, track clicks, and share your content effortlessly. Try Bitlinks today and simplify your online presence!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-pink-50`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
