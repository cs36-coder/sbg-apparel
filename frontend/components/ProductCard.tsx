"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  priceDisplay: string;
  sizes: string[];
  images: string[];
  stripePriceId: string;
  tags?: string[];
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  function handleQuickAdd() {
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      priceDisplay: product.priceDisplay,
      size: product.sizes[0],
      image: product.images[0],
      stripePriceId: product.stripePriceId,
    });
  }

  return (
    <div className="group">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-square bg-muted overflow-hidden mb-3">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.tags?.includes("new") && (
            <span className="absolute top-3 left-3 bg-black text-white text-[10px] font-bold tracking-caps uppercase px-2 py-1">
              New
            </span>
          )}
          {product.tags?.includes("bestseller") && !product.tags?.includes("new") && (
            <span className="absolute top-3 left-3 bg-white text-black text-[10px] font-bold tracking-caps uppercase px-2 py-1 border border-border">
              Best Seller
            </span>
          )}
        </div>

        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-semibold text-sm leading-tight">{product.name}</p>
            <p className="text-subtle text-xs mt-0.5 capitalize">{product.category}</p>
          </div>
          <p className="font-bold text-sm whitespace-nowrap">{product.priceDisplay}</p>
        </div>
      </Link>

      <button
        onClick={handleQuickAdd}
        className="mt-3 w-full border border-black text-black text-xs font-bold tracking-caps uppercase py-2.5 hover:bg-black hover:text-white transition-colors duration-200"
      >
        Quick Add
      </button>
    </div>
  );
}
