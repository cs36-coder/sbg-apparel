"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import products from "@/data/products.json";

const categories = ["all", "tees", "hoodies", "hats", "accessories"];

function ShopContent() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-black tracking-tightest uppercase mb-2">
          {activeCategory === "all"
            ? "All Products"
            : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
        </h1>
        <p className="text-subtle text-sm">{filtered.length} products</p>
      </div>

      {/* Category filters */}
      <div className="flex gap-2 flex-wrap mb-10">
        {categories.map((cat) => (
          <Link
            key={cat}
            href={cat === "all" ? "/shop" : `/shop?category=${cat}`}
            className={`px-4 py-2 text-xs font-bold tracking-caps uppercase border transition-colors ${
              activeCategory === cat
                ? "bg-black text-white border-black"
                : "bg-white text-black border-border hover:border-black"
            }`}
          >
            {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </Link>
        ))}
      </div>

      {/* Product grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-subtle">No products in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="animate-pulse">
            <div className="h-12 bg-muted w-48 mb-10" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i}>
                  <div className="aspect-square bg-muted mb-3" />
                  <div className="h-4 bg-muted mb-2" />
                  <div className="h-4 bg-muted w-20" />
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
