import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SBG Apparel — Saved By God",
  description:
    "Christian-based streetwear apparel. Saved By God. Worn With Purpose. Shop tees, hoodies, hats, and more.",
  keywords: "Christian apparel, faith-based clothing, saved by god, streetwear, SBG",
  openGraph: {
    title: "SBG Apparel — Saved By God",
    description: "Faith-based apparel for those who wear their beliefs without apology.",
    url: "https://sbgapparel.com",
    siteName: "SBG Apparel",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <AnnouncementBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
