import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollRestoration from "@/components/ScrollRestoration";

import { Poppins} from "next/font/google";
import { Sora } from "next/font/google";
import { Inter } from "next/font/google";

import { ThemeProvider } from "next-themes";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sora",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});


export const metadata = {
  title: "Nguyen Thanh Tuan's Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      
        <body className={`${poppins.variable} ${sora.variable} ${inter.variable} bg-[var(--background)] text-[var(--text)]`}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <ScrollRestoration />
            <Navbar />
              <main className="max-w-6xl mx-auto px-4 md:px-8 lg:px-30">{children}</main>
            <Footer />
          </ThemeProvider>
        </body>
      
    </html>
  );
}