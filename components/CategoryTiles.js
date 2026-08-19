import Link from "next/link";
import Image from "next/image";

const tiles = [
  { title: "Combo Offers", href: "/collections/combo-offers", image: "https://cdn.shopify.com/s/files/1/0610/2152/0088/collections/65_-inch-_469-_675-_-65_-3.png?v=1697068534" },
  { title: "Kitchen & Home", href: "/collections/kitchen-and-home-appliances", image: "https://cdn.shopify.com/s/files/1/0610/2152/0088/collections/kitchen_Home_Appliances.jpg?v=1716385474" },
  { title: "ACs & Fans", href: "/collections/air-conditioner-fans-1", image: "https://cdn.shopify.com/s/files/1/0610/2152/0088/collections/Air_Conditioner.jpg?v=1716384883" },
  { title: "Air Fryers", href: "/collections/air-fryers", image: "https://cdn.shopify.com/s/files/1/0610/2152/0088/collections/Air_Fryers.jpg?v=1716385567" },
  { title: "Washing Machines", href: "/collections/white-goods", image: "https://cdn.shopify.com/s/files/1/0610/2152/0088/collections/White_Goods.jpg?v=1724415609" },
  { title: "Fridge & Freezers", href: "/collections/refrigerators", image: "https://cdn.shopify.com/s/files/1/0610/2152/0088/collections/Refrigerator.png?v=1724400599" },
  { title: "Televisions", href: "/collections/televisions-malta", image: "https://cdn.shopify.com/s/files/1/0610/2152/0088/collections/WhatsAppImage2024-02-07at11.47.07_95d6761c_900x_a3f5dac0-ea31-4bf4-99bd-74b7c0faa5a1.webp?v=1724417591" },
  { title: "New Arrivals", href: "/collections/new-arrivals", image: "https://cdn.shopify.com/s/files/1/0610/2152/0088/collections/New_arrival.jpg?v=1724417526" },
];

export default function CategoryTiles() {
  return (
    <section className="max-w-container mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-6">
        <span className="w-1.5 h-7 rounded-full brand-gradient" />
        <h2 className="text-xl sm:text-2xl font-bold text-brand-ink">Shop by Category</h2>
      </div>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-3 sm:gap-4">
        {tiles.map((t) => (
          <Link key={t.title} href={t.href} className="group flex flex-col items-center text-center">
            <div className="w-full aspect-square rounded-full bg-brand-cream border border-brand-line overflow-hidden flex items-center justify-center group-hover:border-brand-orange group-hover:shadow-card transition-all p-2">
              <Image src={t.image} alt={t.title} width={120} height={120} className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform" />
            </div>
            <span className="mt-2.5 text-[12px] sm:text-[13px] font-semibold text-brand-ink group-hover:text-brand-orange leading-tight">{t.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
