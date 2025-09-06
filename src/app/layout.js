// layout.jsx
import { Inter, Fira_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "700"], // <-- specify weights
});

const fira = Fira_Mono({
  subsets: ["latin"],
  variable: "--font-fira",
  weight: ["400", "500", "700"], // <-- must specify
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${fira.variable} antialiased`}>
        <Navbar></Navbar>
        {children}
      </body>
    </html>
  );
}
