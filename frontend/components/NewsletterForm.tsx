"use client";

export default function NewsletterForm() {
  return (
    <form
      className="flex flex-col sm:flex-row gap-3"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="your@email.com"
        required
        className="flex-1 border border-border px-4 py-3 text-sm focus:outline-none focus:border-black"
      />
      <button
        type="submit"
        className="bg-black text-white px-8 py-3 text-sm font-bold tracking-caps uppercase hover:opacity-80 transition-opacity"
      >
        Subscribe
      </button>
    </form>
  );
}
