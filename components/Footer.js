import Link from "next/link";
import Image from "next/image";
import seed from "@/lib/seed-data.json";

function Icon({ path }) {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {path}
    </svg>
  );
}

export default function Footer() {
  const cats = seed.menu.filter((m) => m.handle !== "all");
  return (
    <footer className="bg-brand-inkdark text-white/80 mt-16">
      {/* Trust strip */}
      <div className="border-b border-white/10">
        <div className="max-w-container mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { t: "Fast Malta Delivery", s: "Island-wide shipping", p: <><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></> },
            { t: "Cash on Delivery", s: "Pay when it arrives", p: <><rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" /></> },
            { t: "Secure Checkout", s: "Card & Google Pay", p: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></> },
            { t: "Trusted Brands", s: "Genuine products", p: <><path d="M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 5 2-7L2 9h7z" /></> },
          ].map((f) => (
            <div key={f.t} className="flex flex-col items-center gap-2">
              <span className="text-brand-amber"><Icon path={f.p} /></span>
              <span className="text-sm font-semibold text-white">{f.t}</span>
              <span className="text-xs text-white/60">{f.s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Image src="/logo-white.png" alt="ProChimps" width={180} height={42} className="h-10 w-auto mb-4" />
          <p className="text-sm leading-relaxed text-white/70">
            Your one-stop shop in Malta for home & kitchen appliances, air conditioners, TVs, fridges,
            washing machines and unbeatable combo offers.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition-colors"><Icon path={<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />} /></a>
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition-colors"><Icon path={<><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><line x1="17.5" y1="6.5" x2="17.5" y2="6.5" /></>} /></a>
            <a href="#" aria-label="TikTok" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition-colors"><Icon path={<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Shop</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/products" className="hover:text-brand-amber">All Products</Link></li>
            {cats.map((c) => (
              <li key={c.handle}><Link href={c.href} className="hover:text-brand-amber">{c.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Customer Care</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="#" className="hover:text-brand-amber">Delivery Information</Link></li>
            <li><Link href="#" className="hover:text-brand-amber">Returns & Refunds</Link></li>
            <li><Link href="#" className="hover:text-brand-amber">Warranty</Link></li>
            <li><Link href="#" className="hover:text-brand-amber">Payment Options</Link></li>
            <li><Link href="#" className="hover:text-brand-amber">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-brand-amber">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3"><span className="text-brand-amber mt-0.5"><Icon path={<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>} /></span><span>Malta</span></li>
            <li className="flex items-start gap-3"><span className="text-brand-amber mt-0.5"><Icon path={<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />} /></span><a href="tel:+356" className="hover:text-brand-amber">+356 — — —</a></li>
            <li className="flex items-start gap-3"><span className="text-brand-amber mt-0.5"><Icon path={<><rect x="2" y="4" width="20" height="16" rx="2" /><polyline points="22,6 12,13 2,6" /></>} /></span><a href="mailto:info@prochimps.com" className="hover:text-brand-amber">info@prochimps.com</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} ProChimps Ltd. All rights reserved.</p>
          <div className="flex items-center gap-2">
            {["Visa", "Mastercard", "G Pay", "COD"].map((p) => (
              <span key={p} className="px-2.5 py-1 rounded bg-white/10 text-white/80 font-medium">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
