"use client";

import { useRef, useState } from "react";
import { formatPrice, discountPercent } from "@/lib/format";

const METHODS = [
  { key: "cod", label: "Cash on Delivery", desc: "Pay cash when it arrives", icon: <><rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" /></> },
  { key: "card", label: "Pay by Card", desc: "Visa / Mastercard (Stripe)", icon: <><rect x="3" y="5" width="18" height="14" rx="2" /><line x1="3" y1="10" x2="21" y2="10" /></> },
  { key: "gpay", label: "Google Pay", desc: "Fast one-tap checkout", icon: <><circle cx="12" cy="12" r="9" /><path d="M8 12h8" /></> },
];

function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-brand-muted">{label}</span>
      <input {...props} className="mt-1 w-full rounded-lg border border-brand-line px-3 py-2.5 text-sm outline-none focus:border-brand-orange" />
    </label>
  );
}

export default function BuyBox({ product }) {
  const { price, compareAt, available, title } = product;
  const off = discountPercent(price, compareAt);
  const [qty, setQty] = useState(1);
  const [showCheckout, setShowCheckout] = useState(false);
  const [method, setMethod] = useState(null);
  const [done, setDone] = useState(false);
  const checkoutRef = useRef(null);

  function buyNow() {
    setShowCheckout(true);
    setDone(false);
    if (!method) setMethod("cod");
    // Smoothly reveal the checkout panel
    setTimeout(() => checkoutRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  }

  function placeOrder(e) {
    e.preventDefault();
    // Payment integration is intentionally not wired yet (COD / Stripe / Google Pay
    // to be connected later). This confirms the UX flow only.
    setDone(true);
  }

  return (
    <div>
      {/* Price */}
      <div className="flex items-end gap-3 mb-1">
        <span className="text-3xl font-extrabold text-brand-ink">{formatPrice(price)}</span>
        {compareAt && compareAt > price ? (
          <>
            <span className="text-lg text-brand-muted line-through mb-1">{formatPrice(compareAt)}</span>
            <span className="mb-1.5 brand-gradient text-white text-xs font-bold px-2 py-0.5 rounded">Save {off}%</span>
          </>
        ) : null}
      </div>
      <p className="text-xs text-brand-muted mb-4">Price incl. VAT. Delivery calculated at checkout.</p>

      <div className={`inline-flex items-center gap-2 text-sm font-medium mb-5 ${available ? "text-green-600" : "text-brand-muted"}`}>
        <span className={`w-2 h-2 rounded-full ${available ? "bg-green-500" : "bg-gray-400"}`} />
        {available ? "In stock — ready to ship" : "Currently out of stock"}
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-3 mb-3">
        <span className="text-sm text-brand-muted">Quantity</span>
        <div className="flex items-center border border-brand-line rounded-full">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-10 text-lg text-brand-ink" aria-label="Decrease">−</button>
          <span className="w-8 text-center text-sm font-semibold">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} className="w-10 h-10 text-lg text-brand-ink" aria-label="Increase">+</button>
        </div>
      </div>

      {/* Actions — Buy Now is the primary, highlighted button */}
      <div className="flex flex-col sm:flex-row gap-3 mb-2">
        <button
          onClick={buyNow}
          disabled={!available}
          className="order-1 sm:order-2 flex-1 brand-gradient text-white font-bold py-3.5 rounded-full shadow-card hover:shadow-hover transition-shadow disabled:opacity-60 disabled:cursor-not-allowed"
        >
          Buy Now
        </button>
        <button className="order-2 sm:order-1 flex-1 border border-brand-ink text-brand-ink font-semibold py-3.5 rounded-full hover:bg-brand-cream transition-colors">
          Add to Cart
        </button>
      </div>

      {/* Checkout — hidden until Buy Now is tapped */}
      {showCheckout && (
        <div ref={checkoutRef} className="rounded-xl border-2 border-brand-orange/60 p-4 mt-4 bg-brand-cream/40 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-brand-ink">Checkout — choose how to pay</h3>
            <button onClick={() => setShowCheckout(false)} className="text-brand-muted hover:text-brand-ink" aria-label="Close checkout">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
            {METHODS.map((m) => (
              <button
                key={m.key}
                onClick={() => { setMethod(m.key); setDone(false); }}
                className={`flex items-center gap-2 rounded-lg border p-2.5 text-left transition-colors ${method === m.key ? "border-brand-orange bg-white" : "border-brand-line bg-white/70 hover:border-brand-orange/50"}`}
              >
                <span className="text-brand-orange"><svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">{m.icon}</svg></span>
                <span>
                  <span className="block text-xs font-semibold text-brand-ink leading-tight">{m.label}</span>
                  <span className="block text-[10px] text-brand-muted leading-tight">{m.desc}</span>
                </span>
              </button>
            ))}
          </div>

          {method && !done && (
            <form onSubmit={placeOrder} className="space-y-3">
              {method === "cod" ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Full name" required placeholder="Jane Borg" />
                    <Field label="Phone number" required placeholder="+356 …" />
                  </div>
                  <Field label="Email" type="email" required placeholder="you@email.com" />
                  <Field label="Delivery address (Malta)" required placeholder="Street, Town, Post code" />
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Field label="Cardholder name" required placeholder="Jane Borg" />
                    <Field label="Card number" required placeholder="1234 5678 9012 3456" inputMode="numeric" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Expiry" required placeholder="MM/YY" />
                    <Field label="CVC" required placeholder="123" inputMode="numeric" />
                  </div>
                  <Field label="Billing address (Malta)" required placeholder="Street, Town, Post code" />
                  {method === "gpay" && (
                    <p className="text-xs text-brand-muted">Google Pay will use your saved card and address on supported devices.</p>
                  )}
                </>
              )}

              <button type="submit" className="w-full brand-gradient text-white font-semibold py-3 rounded-full">
                {method === "cod" ? `Place order — ${formatPrice(price * qty)}` : `Pay ${formatPrice(price * qty)}`}
              </button>
              <p className="text-[11px] text-center text-brand-muted">
                Demo checkout — payment processing (Stripe / Google Pay) is not connected yet.
              </p>
            </form>
          )}

          {done && (
            <div className="rounded-lg bg-green-50 border border-green-200 p-4 text-center">
              <p className="text-sm font-semibold text-green-700">Thanks! Your order flow works. 🎉</p>
              <p className="text-xs text-green-600 mt-1">
                Once payment is connected, this will create the order in your Shopify admin
                {method === "cod" ? " as Cash on Delivery." : method === "gpay" ? " via Google Pay." : " via card (Stripe)."}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Reassurance */}
      <ul className="mt-5 space-y-2 text-xs text-brand-muted">
        <li className="flex items-center gap-2"><Dot /> Fast delivery across Malta</li>
        <li className="flex items-center gap-2"><Dot /> Genuine products with manufacturer warranty</li>
        <li className="flex items-center gap-2"><Dot /> Friendly local support</li>
      </ul>
    </div>
  );
}

function Dot() {
  return <span className="w-1.5 h-1.5 rounded-full brand-gradient inline-block" />;
}
