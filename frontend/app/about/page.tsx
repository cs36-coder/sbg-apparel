import Link from "next/link";

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-black text-white py-32">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs font-bold tracking-caps uppercase text-gray-500 mb-6">
            Our Story
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tightest uppercase leading-none mb-6">
            Saved
            <br />
            By God
          </h1>
          <p className="text-lg text-gray-400 max-w-lg mx-auto leading-relaxed">
            Three letters. One declaration. Everything we do starts here.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-3xl mx-auto px-4 py-24">
        <div className="prose prose-lg max-w-none">
          <p className="text-xs font-bold tracking-caps uppercase text-subtle mb-8">
            The Foundation
          </p>
          <h2 className="text-3xl font-black tracking-tighter uppercase mb-6">
            Built on Grace. Designed for Boldness.
          </h2>
          <p className="text-subtle leading-relaxed mb-6">
            SBG Apparel was born from a simple conviction: your faith shouldn&apos;t be
            hidden. Too much Christian apparel looked like it was apologizing
            for what it believed. We wanted something different — garments built
            with the same intentionality and quality as the best streetwear
            brands, but carrying a message that actually matters.
          </p>
          <p className="text-subtle leading-relaxed mb-6">
            SBG stands for <strong>Saved By God</strong>. Not saved by works,
            not saved by religion, not saved by good behavior — but saved by the
            grace of God alone. Ephesians 2:8-9 isn&apos;t just our favorite verse,
            it&apos;s the thesis of everything we make.
          </p>
          <p className="text-subtle leading-relaxed mb-12">
            Every piece is a conversation starter. Every piece is a declaration.
            When you put on SBG, you&apos;re not just wearing a brand — you&apos;re
            wearing a testimony.
          </p>

          <blockquote className="border-l-4 border-black pl-6 my-12">
            <p className="text-xl font-bold italic leading-snug">
              &ldquo;For it is by grace you have been saved, through faith — and
              this is not from yourselves, it is the gift of God.&rdquo;
            </p>
            <footer className="text-subtle text-sm mt-3 font-bold tracking-caps uppercase">
              Ephesians 2:8
            </footer>
          </blockquote>

          <h2 className="text-3xl font-black tracking-tighter uppercase mb-6 mt-16">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: "Quality Without Compromise",
                body: "Premium heavyweight fabrics, oversized fits, and garment-dyed finishes. We build apparel that lasts because what it says deserves to be worn for years.",
              },
              {
                title: "Faith Without Apology",
                body: "We don't water down the message to sell more units. If it's on an SBG piece, it's something we actually believe.",
              },
              {
                title: "Community Over Commerce",
                body: "A portion of every purchase supports local church communities and faith-based organizations. When you buy SBG, the impact spreads.",
              },
              {
                title: "Made to Start Conversations",
                body: "The best testimony is one that opens a door. Our designs are intentionally striking — bold enough to make someone ask, 'What does that mean?'",
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-border pt-6">
                <h3 className="font-bold text-base mb-2">{item.title}</h3>
                <p className="text-subtle text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <Link
            href="/shop"
            className="inline-block bg-black text-white px-10 py-4 text-sm font-bold tracking-caps uppercase hover:opacity-80 transition-opacity"
          >
            Shop the Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
