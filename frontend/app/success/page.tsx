import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-32 text-center">
      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-8">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <p className="text-xs font-bold tracking-caps uppercase text-subtle mb-3">
        Order Confirmed
      </p>
      <h1 className="text-4xl md:text-5xl font-black tracking-tightest uppercase mb-4">
        Thank You
      </h1>
      <p className="text-subtle text-sm leading-relaxed max-w-sm mx-auto mb-10">
        Your order has been received. You&apos;ll get a confirmation email shortly.
        We&apos;re grateful for every person who represents SBG.
      </p>
      <p className="text-xs italic text-subtle mb-10">
        &ldquo;Whatever you do, work at it with all your heart, as working for the
        Lord.&rdquo; — Colossians 3:23
      </p>
      <Link
        href="/shop"
        className="inline-block bg-black text-white px-10 py-4 text-sm font-bold tracking-caps uppercase hover:opacity-80 transition-opacity"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
