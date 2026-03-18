import Link from "next/link";
import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import NewsletterForm from "@/components/NewsletterForm";
import products from "@/data/products.json";

const featured = products.filter((p) => p.featured).slice(0, 4);

const categories = [
  {
    name: "Tees",
    slug: "tees",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
  },
  {
    name: "Hoodies",
    slug: "hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
  },
  {
    name: "Hats",
    slug: "hats",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80",
  },
];

const testimonials = [
  {
    quote:
      "I wore the Romans 8 tee to church and got stopped three times. People genuinely wanted to know the brand.",
    author: "Marcus T.",
    location: "Atlanta, GA",
  },
  {
    quote:
      "Quality is unreal. Heavy, fits perfect, and the message hits every time. SBG is the real deal.",
    author: "Destiny R.",
    location: "Houston, TX",
  },
  {
    quote:
      "Finally apparel that looks premium AND proclaims the Gospel. My whole crew wears SBG now.",
    author: "Jordan L.",
    location: "Chicago, IL",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="flex items-end justify-between mb-10">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase">
            Shop By Category
          </h2>
          <Link
            href="/shop"
            className="text-sm font-bold tracking-caps uppercase underline hover:opacity-60 transition-opacity hidden md:block"
          >
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className="group relative aspect-[4/5] overflow-hidden bg-muted"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-6 left-6">
                <p className="text-white font-black text-2xl tracking-tighter uppercase">
                  {cat.name}
                </p>
                <p className="text-white/70 text-xs font-bold tracking-caps uppercase mt-1">
                  Shop Now →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-muted py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-bold tracking-caps uppercase text-subtle mb-2">
                Community Favorites
              </p>
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase">
                Best Sellers
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-bold tracking-caps uppercase underline hover:opacity-60 transition-opacity hidden md:block"
            >
              Shop All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Scripture Banner */}
      <section className="bg-black text-white py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs font-bold tracking-caps uppercase text-gray-500 mb-6">
            Romans 8:38-39
          </p>
          <blockquote className="text-2xl md:text-4xl font-black tracking-tighter leading-tight mb-6">
            "I am convinced that neither death nor life, neither angels nor
            demons... will be able to separate us from the love of God."
          </blockquote>
          <p className="text-gray-500 text-sm">
            This is the foundation. This is why we build.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-12">
          <p className="text-xs font-bold tracking-caps uppercase text-subtle mb-2">
            The Community
          </p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase">
            What They're Saying
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="border border-border p-8">
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, s) => (
                  <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-black">
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                  </svg>
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <p className="font-bold text-sm">{t.author}</p>
                <p className="text-subtle text-xs">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-muted py-20">
        <div className="max-w-xl mx-auto px-4 text-center">
          <p className="text-xs font-bold tracking-caps uppercase text-subtle mb-2">
            Stay Connected
          </p>
          <h2 className="text-2xl md:text-3xl font-black tracking-tighter uppercase mb-3">
            Join the Movement
          </h2>
          <p className="text-subtle text-sm mb-8">
            New drops, exclusive offers, and faith-based content. No spam, just
            purpose.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
