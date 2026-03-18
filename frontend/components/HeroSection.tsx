import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative bg-black text-white overflow-hidden">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=1600&q=80')",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 py-40 md:py-56 flex flex-col items-center text-center">
        <p className="text-xs font-bold tracking-caps uppercase text-gray-400 mb-6">
          Saved By God · Worn With Purpose
        </p>
        <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tightest uppercase leading-none mb-6">
          SAVED
          <br />
          BY GOD
        </h1>
        <p className="text-base md:text-lg text-gray-300 max-w-md leading-relaxed mb-10">
          Apparel for those who wear their faith without apology. Every piece, a
          declaration.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/shop"
            className="bg-white text-black px-10 py-4 text-sm font-bold tracking-caps uppercase hover:opacity-80 transition-opacity"
          >
            Shop Now
          </Link>
          <Link
            href="/about"
            className="border border-white text-white px-10 py-4 text-sm font-bold tracking-caps uppercase hover:bg-white hover:text-black transition-colors"
          >
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
