import Link from "next/link";

export default function PromoBanner() {
  return (
    <section className="max-w-container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-brand-ink text-white p-8 flex items-center justify-between overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold">Pay on Delivery</h3>
            <p className="text-white/70 text-sm mt-2 max-w-xs">Order now and pay cash when your appliance arrives at your door in Malta.</p>
            <Link href="/products" className="inline-block mt-4 bg-brand-amber text-brand-ink font-semibold px-5 py-2.5 rounded-full text-sm hover:brightness-105">Start shopping</Link>
          </div>
          <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-white/5" />
        </div>
        <div className="rounded-2xl brand-gradient text-white p-8 flex items-center justify-between overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold">Combo & Save</h3>
            <p className="text-white/90 text-sm mt-2 max-w-xs">Bundle a washer + dryer, or a TV + soundbar, and save up to 30%.</p>
            <Link href="/collections/combo-offers" className="inline-block mt-4 bg-white text-brand-ink font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-brand-cream">See combo offers</Link>
          </div>
          <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10" />
        </div>
      </div>
    </section>
  );
}
