import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "./Navbar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Salon Luxe",
  description: "Dark & Gold Luxury Salon Experience",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} bg-[#111111] text-white`}>
        <Navbar />
        <main className="max-w-6xl mx-auto px-6 py-16 space-y-20">
          {children}
        </main>
      </body>
    </html>
  );
}