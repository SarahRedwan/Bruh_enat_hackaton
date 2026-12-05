import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Poppins } from "next/font/google";
import { Noto_Sans_Ethiopic } from "next/font/google";
import { SitePreferencesProvider } from "@/components/site-preferences";
import { Header } from "@/components/header";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});
const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-ethiopic",
});

export const metadata: Metadata = {
  title: "ናታ - Her story. Her voice. Her choice.",
  description: "ናታ - A women's and girls' wellness and support platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${notoSansEthiopic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SitePreferencesProvider>
          <Header />
          {children}
        </SitePreferencesProvider>
      </body>
    </html>
  );
}