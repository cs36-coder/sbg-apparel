"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <CartDrawer />
      <nav className="sticky top-0 z-40 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 -ml-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-5 h-0.5 bg-black mb-1.5" />
            <div className="w-5 h-0.5 bg-black mb-1.5" />
            <div className="w-5 h-0.5 bg-black" />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-black tracking-tightest uppercase absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
          >
            SBG
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-caps uppercase">
            <Link href="/shop" className="hover:opacity-60 transition-opacity">
              Shop
            </Link>
            <Link
              href="/shop?category=tees"
              className="hover:opacity-60 transition-opacity"
            >
              Tees
            </Link>
            <Link
              href="/shop?category=hoodies"
              className="hover:opacity-60 transition-opacity"
            >
              Hoodies
            </Link>
            <Link
              href="/shop?category=hats"
              className="hover:opacity-60 transition-opacity"
            >
              Hats
            </Link>
            <Link
              href="/about"
              className="hover:opacity-60 transition-opacity"
            >
              About
            </Link>
          </div>

          {/* Cart */}
          <button
            onClick={openCart}
            className="relative p-2 -mr-2"
            aria-label="Open cart"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-white">
            <div className="flex flex-col px-4 py-4 gap-4 text-sm font-semibold tracking-caps uppercase">
              <Link href="/shop" onClick={() => setMobileOpen(false)}>
                Shop All
              </Link>
              <Link
                href="/shop?category=tees"
                onClick={() => setMobileOpen(false)}
              >
                Tees
              </Link>
              <Link
                href="/shop?category=hoodies"
                onClick={() => setMobileOpen(false)}
              >
                Hoodies
              </Link>
              <Link
                href="/shop?category=hats"
                onClick={() => setMobileOpen(false)}
              >
                Hats
              </Link>
              <Link href="/about" onClick={() => setMobileOpen(false)}>
                About
              </Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)}>
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
