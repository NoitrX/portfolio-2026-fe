import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";



const poppins = Poppins({
  subsets: ["latin"],
  weight: ['300', '400', '600', '700', '800'],
  variable: '--font-poppins'
})

export const metadata: Metadata = {
  title: "Naufhal's Portfolio",
  description: "Fullstack Web Developer | Naufhal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} antialiased`}
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
