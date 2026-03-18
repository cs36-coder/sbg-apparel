"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import products from "@/data/products.json";

export default function ProductPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product && product.sizes.length === 1) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Link href="/shop" className="underline text-sm font-bold">
          Back to shop
        </Link>
      </div>
    );
  }

  function handleAddToCart() {
    if (!selectedSize) {
      alert("Please select a size.");
      return;
    }
    addItem({
      id: product!.id,
      slug: product!.slug,
      name: product!.name,
      price: product!.price,
      priceDisplay: product!.priceDisplay,
      size: selectedSize,
      image: product!.images[0],
      stripePriceId: product!.stripePriceId,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Breadcrumb */}
      <nav className="text-xs text-subtle mb-8 flex gap-2 items-center">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-foreground">
          Shop
        </Link>
        <span>/</span>
        <Link
          href={`/shop?category=${product.category}`}
          className="hover:text-foreground capitalize"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="relative aspect-square bg-muted overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <p className="text-xs font-bold tracking-caps uppercase text-subtle mb-2 capitalize">
            {product.category}
          </p>
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase mb-3">
            {product.name}
          </h1>
          <p className="text-2xl font-bold mb-6">{product.priceDisplay}</p>

          <p className="text-sm text-subtle leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Size selector */}
          {product.sizes.length > 1 ? (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold tracking-caps uppercase">
                  Select Size
                </p>
                <button className="text-xs text-subtle underline">
                  Size Guide
                </button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border text-sm font-bold transition-colors ${
                      selectedSize === size
                        ? "bg-black text-white border-black"
                        : "bg-white text-black border-border hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mb-8">
              <p className="text-xs font-bold tracking-caps uppercase mb-2">
                Size
              </p>
              <p className="text-sm">{product.sizes[0]}</p>
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-4 text-sm font-bold tracking-caps uppercase transition-all ${
              added
                ? "bg-green-600 text-white"
                : "bg-black text-white hover:opacity-80"
            }`}
          >
            {added ? "Added to Cart ✓" : "Add to Cart"}
          </button>

          {/* Trust signals */}
          <div className="mt-8 pt-8 border-t border-border flex flex-col gap-3">
            <div className="flex items-center gap-3 text-sm text-subtle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              <span>Free shipping on orders over $75</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-subtle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              <span>30-day returns</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-subtle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>Secure checkout via Stripe</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="text-2xl font-black tracking-tighter uppercase mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => (
              <Link key={p.id} href={`/product/${p.slug}`} className="group">
                <div className="relative aspect-square bg-muted overflow-hidden mb-3">
                  <Image
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="font-semibold text-sm">{p.name}</p>
                <p className="text-sm font-bold mt-0.5">{p.priceDisplay}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
