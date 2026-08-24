"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CreditCard, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { iconMap, productCategories, siteConfig } from "@/config/site";
import { products } from "@/lib/data/products";

const campaignImages = {
  hero: "/images/campaign/detailforge-hero-workshop.png",
  routine: "/images/campaign/detailforge-routine-still-life.png",
};

const routine = [
  { step: "01", title: "Clean", description: "Start with the right wash tool for the surface in front of you." },
  { step: "02", title: "Refine", description: "Reach trim, wheels, and contours with purposeful brushes and pads." },
  { step: "03", title: "Finish", description: "Dry and polish with the control needed for a clean final pass." },
];

export default function HomePage() {
  const featuredProducts = products
    .filter((product) => product.featured)
    .filter((product) => !/cleaner|concentrate|foam|shine/i.test(`${product.title} ${product.description}`))
    .slice(0, 5);

  const trustItems = [
    { icon: Truck, title: "Free shipping", detail: `Orders over $${siteConfig.freeShippingThreshold}` },
    { icon: RotateCcw, title: `${siteConfig.returnWindowDays}-day returns`, detail: "For eligible unused items" },
    { icon: ShieldCheck, title: "Clear coverage", detail: "1 year electronics · 90 days tools" },
    { icon: CreditCard, title: "Checkout details", detail: "Review shipping and return terms" },
  ];

  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-[var(--color-background)]">
        <div className="container-custom grid min-h-[min(780px,calc(100vh-80px))] items-stretch lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="relative z-10 flex max-w-2xl flex-col justify-center py-[4.5rem] lg:col-span-5 lg:py-24"
          >
            <p className="mb-7 text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-primary)]">
              The Detail Journal
            </p>
            <h1 className="max-w-xl text-5xl leading-[0.92] text-[var(--color-primary)] sm:text-6xl lg:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
              Precision in Every <span className="text-[var(--color-accent-dark)]">Detail.</span>
            </h1>
            <p className="mt-7 max-w-md text-base leading-8 text-[var(--color-text-muted)] sm:text-lg">
              Purposeful brushes, towels, pads, and kits for the people who make every pass count.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-accent">
                Shop all tools <ArrowRight size={18} />
              </Link>
              <Link href="/shop?category=car-care-kits" className="btn-journal-outline">
                Explore kits
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative -mx-6 min-h-[460px] overflow-hidden sm:-mx-8 lg:col-span-7 lg:mx-0 lg:min-h-0"
          >
            {/* Promotional campaign image — never used as catalog product media. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={campaignImages.hero}
              alt="Detailer carefully finishing a dark car in a bright workshop"
              className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-[var(--color-primary)] text-white">
        <div className="container-custom grid divide-y divide-white/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-4 py-6 sm:px-5 lg:px-7">
                <Icon size={22} strokeWidth={1.65} className="shrink-0 text-[var(--color-accent)]" />
                <div>
                  <p className="text-sm font-bold tracking-tight">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-5 text-white/65">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-padding overflow-hidden bg-[var(--color-background)]">
        <div className="container-custom">
          <div className="routine-layout">
            <div className="routine-copy">
              <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent-dark)]">The 3-stage routine</p>
                <h2 className="routine-title mt-4 max-w-md text-4xl leading-[0.98] text-[var(--color-primary)] sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
                Tools, curated for every detail.
              </h2>
                <p className="routine-intro">
              Build a reliable routine around the surfaces you touch most. Start simple, work deliberately, and keep the finish in view.
            </p>
              </div>

              <div className="routine-steps">
              {routine.map((item) => (
                  <div key={item.step} className="routine-step">
                  <p className="text-xs font-bold tracking-[0.16em] text-[var(--color-accent-dark)]">{item.step}</p>
                  <h3 className="mt-4 text-2xl text-[var(--color-primary)]" style={{ fontFamily: "var(--font-display)" }}>{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[var(--color-text-muted)]">{item.description}</p>
                  <ArrowRight size={17} className="mt-6 text-[var(--color-primary)]" />
                </div>
              ))}
            </div>
            </div>
 
            <div className="routine-image">
              {/* Promotional still life — intentionally separate from product images. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={campaignImages.routine}
                alt="Microfiber towels, brushes, and pads arranged in a sunlit studio"
                className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-border)] bg-white py-14 sm:py-[4.5rem]">
        <div className="container-custom">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent-dark)]">Shop by category</p>
              <h2 className="mt-3 text-3xl text-[var(--color-primary)] sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>Find the right tool for the job.</h2>
            </div>
            <Link href="/shop" className="hidden items-center gap-2 border-b border-[var(--color-primary)] pb-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-primary)] md:flex">
              View all tools <ArrowRight size={15} />
            </Link>
          </div>
          <div className="category-ribbon">
            {productCategories.map((category) => {
              const Icon = iconMap[category.icon];
              return (
                <Link
                  key={category.slug}
                  href={`/shop?category=${category.slug}`}
                  className="category-ribbon-item group"
                >
                  <div className="flex items-start justify-between gap-3">
                    {Icon && <Icon size={25} strokeWidth={1.45} className="text-[var(--color-primary)] transition-colors group-hover:text-[var(--color-accent)]" />}
                    <ArrowRight size={16} className="text-[var(--color-primary)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--color-accent)]" />
                  </div>
                  <p className="category-ribbon-label text-[var(--color-primary)] transition-colors group-hover:text-white">{category.shortName}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-[var(--color-background)]">
        <div className="container-custom">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent-dark)]">Selected tools</p>
              <h2 className="mt-3 text-4xl text-[var(--color-primary)] sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>The everyday edit.</h2>
            </div>
            <Link href="/shop" className="btn-journal-outline">Explore the collection <ArrowRight size={17} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
            {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-primary)] py-16 text-white sm:py-20">
        <div className="container-custom grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">A better starting point</p>
            <h2 className="mt-4 max-w-2xl text-4xl leading-[0.98] sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
              Start with the surface. Choose the tool with purpose.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-base leading-7 text-white/65">Browse tools by task, assemble a practical kit, and keep your workflow focused from the first wash to the final dry.</p>
            <Link href="/shop" className="btn-accent mt-7">Browse all tools <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
