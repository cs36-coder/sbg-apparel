"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: connect to email service (e.g. Resend, Formspree)
    setSubmitted(true);
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-24">
      <p className="text-xs font-bold tracking-caps uppercase text-subtle mb-3">
        Get in Touch
      </p>
      <h1 className="text-4xl md:text-5xl font-black tracking-tightest uppercase mb-3">
        Contact Us
      </h1>
      <p className="text-subtle text-sm mb-12">
        Questions about an order, wholesale inquiries, or just want to connect?
        We&apos;d love to hear from you.
      </p>

      {submitted ? (
        <div className="bg-muted border border-border p-8 text-center">
          <h2 className="font-black text-xl uppercase tracking-tighter mb-2">
            Message Received
          </h2>
          <p className="text-subtle text-sm">
            We&apos;ll get back to you within 1–2 business days.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-bold tracking-caps uppercase block mb-2">
                First Name
              </label>
              <input
                type="text"
                required
                className="w-full border border-border px-4 py-3 text-sm focus:outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="text-xs font-bold tracking-caps uppercase block mb-2">
                Last Name
              </label>
              <input
                type="text"
                required
                className="w-full border border-border px-4 py-3 text-sm focus:outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold tracking-caps uppercase block mb-2">
              Email
            </label>
            <input
              type="email"
              required
              className="w-full border border-border px-4 py-3 text-sm focus:outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="text-xs font-bold tracking-caps uppercase block mb-2">
              Subject
            </label>
            <select className="w-full border border-border px-4 py-3 text-sm focus:outline-none focus:border-black bg-white">
              <option>Order Question</option>
              <option>Returns & Exchanges</option>
              <option>Wholesale Inquiry</option>
              <option>Partnership</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold tracking-caps uppercase block mb-2">
              Message
            </label>
            <textarea
              required
              rows={6}
              className="w-full border border-border px-4 py-3 text-sm focus:outline-none focus:border-black resize-none"
            />
          </div>

          <button
            type="submit"
            className="bg-black text-white py-4 text-sm font-bold tracking-caps uppercase hover:opacity-80 transition-opacity"
          >
            Send Message
          </button>
        </form>
      )}

      {/* Info */}
      <div className="mt-16 pt-12 border-t border-border grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <p className="text-xs font-bold tracking-caps uppercase mb-2">
            Email
          </p>
          <p className="text-subtle text-sm">hello@sbgapparel.com</p>
        </div>
        <div>
          <p className="text-xs font-bold tracking-caps uppercase mb-2">
            Response Time
          </p>
          <p className="text-subtle text-sm">1–2 business days</p>
        </div>
      </div>
    </div>
  );
}
