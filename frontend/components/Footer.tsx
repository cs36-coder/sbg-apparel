import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-32">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-black tracking-tightest uppercase mb-3">
            SBG Apparel
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
            Saved By God. Worn With Purpose. Faith-based apparel for those who
            wear their beliefs without apology.
          </p>
          <p className="text-xs text-gray-600 mt-4 italic">
            "For it is by grace you have been saved, through faith." — Eph 2:8
          </p>
        </div>

        {/* Shop links */}
        <div>
          <h3 className="text-xs font-bold tracking-caps uppercase mb-4 text-gray-400">
            Shop
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-gray-300">
            <li>
              <Link href="/shop" className="hover:text-white transition-colors">
                All Products
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=tees"
                className="hover:text-white transition-colors"
              >
                Tees
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=hoodies"
                className="hover:text-white transition-colors"
              >
                Hoodies
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=hats"
                className="hover:text-white transition-colors"
              >
                Hats
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=accessories"
                className="hover:text-white transition-colors"
              >
                Accessories
              </Link>
            </li>
          </ul>
        </div>

        {/* Info links */}
        <div>
          <h3 className="text-xs font-bold tracking-caps uppercase mb-4 text-gray-400">
            Info
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-gray-300">
            <li>
              <Link
                href="/about"
                className="hover:text-white transition-colors"
              >
                Our Story
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Shipping & Returns
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Size Guide
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <span>© {new Date().getFullYear()} SBG Apparel. All rights reserved.</span>
          <span className="tracking-caps uppercase font-semibold">
            Saved By God
          </span>
        </div>
      </div>
    </footer>
  );
}
