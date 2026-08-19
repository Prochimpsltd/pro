import Hero from "@/components/Hero";
import CategoryTiles from "@/components/CategoryTiles";
import ProductRail from "@/components/ProductRail";
import SeoContent from "@/components/SeoContent";
import PromoBanner from "@/components/PromoBanner";
import { getCollection, getAllProducts } from "@/lib/shopify";

export const revalidate = 300;

export default async function HomePage() {
  const [combo, featured, kitchen, acfans, tvs, fridge, washing, all] = await Promise.all([
    getCollection("combo-offers", { first: 10 }),
    getCollection("new-arrivals", { first: 10 }),
    getCollection("kitchen-and-home-appliances", { first: 10 }),
    getCollection("air-conditioner-fans-1", { first: 10 }),
    getCollection("televisions-malta", { first: 10 }),
    getCollection("refrigerators", { first: 10 }),
    getCollection("white-goods", { first: 10 }),
    getAllProducts({ first: 40 }),
  ]);

  // Best sellers: a value-led mix from the whole catalogue (biggest discounts first)
  const bestSellers = [...all]
    .filter((p) => p.compareAt && p.compareAt > p.price)
    .sort((a, b) => (b.compareAt - b.price) - (a.compareAt - a.price))
    .slice(0, 10);

  return (
    <>
      <Hero />
      <CategoryTiles />

      <ProductRail label="Best Combo Offers" href="/collections/combo-offers" products={combo?.products} />
      <ProductRail label="Featured Products" href="/collections/new-arrivals" products={featured?.products} />

      <PromoBanner />

      <ProductRail label="Best Sellers" href="/products" products={bestSellers} />
      <ProductRail label="Kitchen & Home Appliances" href="/collections/kitchen-and-home-appliances" products={kitchen?.products} />
      <ProductRail label="Air Conditioners & Fans" href="/collections/air-conditioner-fans-1" products={acfans?.products} />
      <ProductRail label="TVs" href="/collections/televisions-malta" products={tvs?.products} />
      <ProductRail label="Fridge & Freezers" href="/collections/refrigerators" products={fridge?.products} />
      <ProductRail label="Washing Machines & Tumble Dryers" href="/collections/white-goods" products={washing?.products} />

      <SeoContent />
    </>
  );
}
