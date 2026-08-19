import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="max-w-container mx-auto px-4 pt-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main hero */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-2xl brand-gradient text-white min-h-[300px] sm:min-h-[360px] flex">
          <div className="relative z-10 p-8 sm:p-12 flex flex-col justify-center max-w-lg">
            <span className="inline-flex w-fit items-center gap-2 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold mb-4">
              Malta’s Home & Appliance Store
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              Big Brands.<br />Smart Prices.
            </h1>
            <p className="mt-4 text-white/90 text-sm sm:text-base max-w-md">
              Kitchen & home appliances, air conditioners, TVs, fridges and washing machines —
              with unbeatable combo offers and delivery across Malta.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/collections/combo-offers" className="bg-white text-brand-ink font-semibold px-5 py-3 rounded-full text-sm hover:bg-brand-cream transition-colors">
                Shop Combo Offers
              </Link>
              <Link href="/products" className="border border-white/60 text-white font-semibold px-5 py-3 rounded-full text-sm hover:bg-white/10 transition-colors">
                Browse All Products
              </Link>
            </div>
          </div>
          {/* decorative circles */}
          <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-white/10" />
          <div className="absolute right-10 bottom-0 w-40 h-40 rounded-full bg-white/10" />
        </div>

        {/* Side promos */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
          <Link href="/collections/air-conditioner-fans-1" className="group relative overflow-hidden rounded-2xl bg-brand-cream border border-brand-line p-5 flex flex-col justify-between min-h-[140px] sm:min-h-[172px]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-brand-orange">Beat the Heat</span>
              <h3 className="text-lg font-bold text-brand-ink mt-1 leading-tight">Air Conditioners<br />& Fans</h3>
            </div>
            <span className="text-sm font-semibold text-brand-ink group-hover:text-brand-orange">Shop now →</span>
            <Image src="https://cdn.shopify.com/s/files/1/0610/2152/0088/collections/Air_Conditioner.jpg?v=1716384883" alt="Air Conditioners" width={120} height={120} className="absolute right-2 bottom-2 w-24 h-24 object-contain opacity-90 group-hover:scale-105 transition-transform" />
          </Link>
          <Link href="/collections/televisions-malta" className="group relative overflow-hidden rounded-2xl bg-brand-ink text-white p-5 flex flex-col justify-between min-h-[140px] sm:min-h-[172px]">
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-brand-amber">4K & QLED</span>
              <h3 className="text-lg font-bold mt-1 leading-tight">Smart TVs<br />from €89</h3>
            </div>
            <span className="text-sm font-semibold text-white/90 group-hover:text-brand-amber">Shop now →</span>
            <Image src="https://cdn.shopify.com/s/files/1/0610/2152/0088/files/toshiba55inch.jpg?v=1743151679" alt="Televisions" width={120} height={120} className="absolute right-2 bottom-2 w-24 h-24 object-contain rounded opacity-90 group-hover:scale-105 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
