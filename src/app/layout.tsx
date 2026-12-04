import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { CartProvider } from "@/lib/CartContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Sarina Cheesecakes & Bakery | Luxury Artisan Cheesecakes in Jaipur",
  description: "Experience luxury artisan cheesecakes handcrafted daily in Jaipur. Premium European cream cheese, locally sourced ingredients, and Parisian elegance.",
  keywords: ["cheesecake", "bakery", "Jaipur", "artisan", "luxury desserts", "handcrafted"],
  openGraph: {
    title: "Sarina Cheesecakes & Bakery",
    description: "Luxury artisan cheesecakes handcrafted daily in Jaipur",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${montserrat.variable} antialiased overflow-x-hidden`}
        style={{ fontFamily: "var(--font-cormorant), serif" }}
      >
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
