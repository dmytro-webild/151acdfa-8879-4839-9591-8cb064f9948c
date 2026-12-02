import { useState } from "react";
import Reveal from "@/components/kit/Reveal";

const PRODUCT_PHOTOS = [
  "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/147963e5-8f48-4155-a45c-60ecdd08b960.jpg",
  "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/429e73bc-8cb6-4488-bd43-6284c63fd8ec.jpg",
  "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/076765bf-30d1-486c-bb80-191c117ff311.jpg",
  "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/0506712b-e756-461e-a6db-9b24a683bb1d.jpg"
];

const PACKAGES = [
  {
    id: "1-seat",
    name: "1 Seat Cover",
    price: "A$129",
    savings: null,
    checkoutUrl: "https://m64y-y75gyx-9u.myshopify.com/cart/57796151836977:1",
    desc: "Single ventilated seat cover for driver comfort."
  },
  {
    id: "2-seats",
    name: "2 Seats (Driver + Passenger)",
    price: "A$229",
    savings: "Save A$29 — Best Value",
    checkoutUrl: "https://m64y-y75gyx-9u.myshopify.com/cart/57796151869745:1",
    desc: "Complete pair for both front seats."
  }
];

const ADDONS = [
  {
    title: "CalmCruise Memory Foam Headrest Pillow",
    price: "A$49.95",
    description: "Ergonomic memory foam neck support wrapped in breathable cooling mesh fabric.",
    imageSrc: "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/87e8e7ae-dad7-4bd6-a052-a338e7a1bbf8.png?_wi=2",
    checkoutUrl: "https://m64y-y75gyx-9u.myshopify.com/cart/57796535288113:1"
  },
  {
    title: "CalmCruise Seat Gap Organiser (Driver + Passenger)",
    price: "A$59.95",
    description: "Stops phones, coins, and keys from slipping down seat gaps with built-in bottle holders.",
    imageSrc: "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/88980af9-928c-4da7-89f4-22519ee23877.jpg?_wi=2",
    checkoutUrl: "https://m64y-y75gyx-9u.myshopify.com/cart/57796535419185:1"
  },
  {
    title: "CalmCruise Record Player Vent Diffuser",
    price: "A$34.95",
    description: "Retro turntable vent diffuser that spins with AC airflow to keep your vehicle smelling fresh.",
    imageSrc: "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/1617529925100.jpg?_wi=2",
    checkoutUrl: "https://m64y-y75gyx-9u.myshopify.com/cart/57796535550257:1"
  }
];

const KEY_BENEFITS = [
  {
    title: "Built-in Fans in Seat & Backrest",
    desc: "Active cooling fans pull air through breathable mesh so your back and legs stay dry."
  },
  {
    title: "Plugs into 12V Socket",
    desc: "100% plug-and-play power into your car's standard 12V socket. No hardwiring or battery needed."
  },
  {
    title: "Adjustable Fan Speeds",
    desc: "Control airflow output with easy high, medium, and low speed settings."
  },
  {
    title: "Straps on in 2 Minutes",
    desc: "Secures over headrest and seat base with heavy-duty non-slip straps. Stays firmly in place."
  },
  {
    title: "Fits Most Cars, Utes & SUVs",
    desc: "Universal ergonomic contouring fits leather and cloth seats across all major vehicle makes."
  }
];

const INSTALL_STEPS = [
  {
    step: "01",
    title: "Position Cover & Secure Headrest Strap",
    desc: "Lay the CalmCruise cover over your car seat and slip the top elastic strap over the headrest."
  },
  {
    step: "02",
    title: "Fasten Bottom Hooks & Base Straps",
    desc: "Tuck the middle anchors into the seat gap and hook the bottom straps under the seat frame."
  },
  {
    step: "03",
    title: "Plug into 12V Socket & Select Speed",
    desc: "Plug the power cable directly into your 12V socket, toggle fan speed, and enjoy instant cool air."
  }
];

const FAQS = [
  {
    q: "How does the ventilated seat cover keep me cool?",
    a: "Built-in electric fans located in both the seat cushion and backrest circulate air through honeycomb breathable mesh. This prevents sweat buildup on hot leather or cloth seats during hot Aussie days."
  },
  {
    q: "How is it powered?",
    a: "It plugs directly into your car, ute, or SUV's 12V cigarette lighter power socket. No tools or auto-electrician needed."
  },
  {
    q: "Will it fit my car?",
    a: "Yes! CalmCruise is designed as a universal fit that contours to standard front seats in small cars, sedans, 4WDs, utes, and SUVs."
  },
  {
    q: "How fast is shipping within Australia?",
    a: "We offer free tracked shipping Australia-wide on all orders. Orders dispatch within 1–3 business days and arrive in 2–4 weeks. If an order isn't delivered within 30 business days, we provide a replacement or full refund."
  },
  {
    q: "Does it damage leather seats?",
    a: "Not at all. The backing material is smooth and non-abrasive with anti-slip silicone dots that grip without scratching leather or vinyl."
  },
  {
    q: "What is your returns policy?",
    a: "Faulty or damaged items are replaced or refunded promptly. We also accept change-of-mind returns within 30 days of delivery. Reach us anytime at tarikoorloff1@gmail.com."
  }
];

export default function VentilatedSeatCoverPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState(PACKAGES[0]);

  return (
    <div className="bg-slate-900 text-white min-h-screen">
      {/* Top Banner / Breadcrumbs */}
      <div className="border-b border-sky-900/50 bg-slate-950/80 py-3">
        <div className="mx-auto w-[var(--container)] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <a href="/" className="hover:text-sky-300 transition-colors">Home</a>
            <span>/</span>
            <span className="text-sky-400 font-semibold">CalmCruise™ Ventilated Seat Cover</span>
          </div>
          <div className="flex items-center gap-2 text-sky-200 text-[11px] font-medium bg-sky-950/70 px-3 py-1 rounded-full border border-sky-500/20">
            <span>🇦🇺 Australian Stock</span>
            <span>•</span>
            <span>Free Tracked Shipping</span>
          </div>
        </div>
      </div>

      {/* Main Product Showcase (Gallery + Purchase Card) */}
      <section className="py-10 md:py-16">
        <div className="mx-auto w-[var(--container)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Gallery Column */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative aspect-4/3 sm:aspect-16/11 w-full overflow-hidden rounded-2xl border border-sky-400/20 bg-slate-950 shadow-2xl">
              <img
                src={PRODUCT_PHOTOS[selectedPhoto]}
                alt={`CalmCruise Ventilated Seat Cover view ${selectedPhoto + 1}`}
                className="size-full object-cover transition-all duration-300"
              />
              <span className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur border border-sky-400/30 text-sky-300 text-[11px] font-bold px-3 py-1 rounded-full">
                Photo {selectedPhoto + 1} of {PRODUCT_PHOTOS.length}
              </span>
            </div>

            {/* Photo Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {PRODUCT_PHOTOS.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedPhoto(idx)}
                  className={`relative aspect-square overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                    selectedPhoto === idx
                      ? "border-sky-400 ring-2 ring-sky-400/50 scale-95"
                      : "border-slate-800 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="size-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Purchasing Card */}
          <div className="lg:col-span-5 flex flex-col gap-6 bg-slate-950/80 p-6 md:p-8 rounded-2xl border border-sky-500/20 shadow-xl">
            <div>
              <span className="inline-block bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                🔥 Aussie Summer Must-Have
              </span>
              <h1 className="text-2xl sm:text-3xl font-heading uppercase text-white leading-tight">
                CalmCruise™ Ventilated Seat Cover
              </h1>
              <div className="flex items-center gap-2 mt-2 text-sm text-slate-300">
                <span className="text-amber-400 text-base">★★★★★</span>
                <span className="font-semibold text-white">4.9/5</span>
                <span className="text-slate-400 text-xs">(180+ Aussie Drivers Verified)</span>
              </div>
            </div>

            {/* Key Value Proposition */}
            <p className="text-sm text-slate-300 leading-relaxed border-t border-b border-slate-800 py-4">
              Stop sitting on scorching seats and driving with a sweaty back. CalmCruise uses built-in fans to actively pull cool airflow through your seat cushion and backrest.
            </p>

            {/* Package Selector */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold uppercase tracking-wider text-sky-300">
                Select Package:
              </label>

              <div className="flex flex-col gap-3">
                {PACKAGES.map((pkg) => {
                  const isSelected = selectedPackage.id === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPackage(pkg)}
                      className={`relative text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between ${
                        isSelected
                          ? "border-sky-400 bg-sky-950/60 ring-2 ring-sky-400/30"
                          : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`size-4 rounded-full border-2 flex items-center justify-center ${isSelected ? "border-sky-400 bg-sky-400" : "border-slate-600"}`}>
                            {isSelected && <span className="size-1.5 rounded-full bg-slate-950" />}
                          </span>
                          <span className="font-bold text-white text-sm">{pkg.name}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 pl-6">{pkg.desc}</p>
                      </div>
                      <div className="text-right shrink-0 pl-3">
                        <div className="text-base font-extrabold text-white">{pkg.price}</div>
                        {pkg.savings && (
                          <span className="text-[10px] font-bold text-sky-300 bg-sky-900/70 border border-sky-400/30 px-2 py-0.5 rounded block mt-1">
                            {pkg.savings}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Direct Shopify Checkout CTA */}
            <div className="flex flex-col gap-3 pt-2">
              <a
                href={selectedPackage.checkoutUrl}
                className="w-full py-4 px-6 bg-sky-500 hover:bg-sky-400 text-slate-950 text-center font-extrabold text-lg uppercase tracking-wider rounded-xl shadow-lg hover:shadow-sky-500/20 transition-all duration-200 transform active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Buy Now — {selectedPackage.price}</span>
                <span className="text-xl">→</span>
              </a>

              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="text-sky-400">🚚</span> Free AU Tracked Shipping
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sky-400">⚡</span> Dispatched in 1-3 Days
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sky-400">🛡️</span> 30-Day Money Back
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sky-400">🔒</span> 100% Secure Checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits List */}
      <section className="py-14 bg-slate-950 border-y border-sky-900/30">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-10">
          <Reveal variant="fade" className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-400 block mb-1">Engineered Comfort</span>
            <h2 className="text-2xl sm:text-3xl font-heading uppercase text-white">Key Product Benefits</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {KEY_BENEFITS.map((b, idx) => (
              <Reveal key={idx} variant="up" delay={idx * 0.1} className="bg-slate-900/90 p-6 rounded-xl border border-sky-500/20 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 rounded-lg bg-sky-500/20 text-sky-300 items-center justify-center font-bold text-sm border border-sky-400/30">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading uppercase text-white text-base">{b.title}</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{b.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Install Guide */}
      <section className="py-16">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-10">
          <Reveal variant="fade" className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-400 block mb-1">Quick Setup</span>
            <h2 className="text-2xl sm:text-3xl font-heading uppercase text-white">3-Step 2-Minute Installation</h2>
            <p className="text-xs text-slate-400 mt-2">No tools, no wiring, no seat removal needed.</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSTALL_STEPS.map((step, idx) => (
              <Reveal key={idx} variant="up" delay={idx * 0.15} className="bg-slate-950 p-6 rounded-xl border border-slate-800 flex flex-col gap-3 relative overflow-hidden">
                <span className="absolute -top-3 -right-2 font-heading text-6xl text-sky-500/10 select-none">
                  {step.step}
                </span>
                <span className="flex size-9 rounded-lg bg-sky-500 text-slate-950 items-center justify-center font-extrabold text-sm">
                  {step.step}
                </span>
                <h3 className="font-heading uppercase text-white text-base mt-2">{step.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping & Returns Details */}
      <section className="py-16 bg-slate-950 border-t border-slate-800">
        <div className="mx-auto w-[var(--container)] grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal variant="up" className="bg-slate-900 p-6 rounded-2xl border border-sky-500/20 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🚚</span>
              <h3 className="font-heading uppercase text-white text-lg">Australia-Wide Shipping</h3>
            </div>
            <ul className="text-xs text-slate-300 flex flex-col gap-2.5 border-t border-slate-800 pt-4">
              <li className="flex items-start gap-2">
                <span className="text-sky-400 font-bold">•</span>
                <span><strong>Free Tracked Delivery:</strong> Australia-wide on all seat cover orders.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-400 font-bold">•</span>
                <span><strong>Dispatch Time:</strong> Orders ship within 1–3 business days.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-400 font-bold">•</span>
                <span><strong>Delivery Window:</strong> Standard arrival is 2–4 weeks with tracking.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-400 font-bold">•</span>
                <span><strong>30 Business Day Guarantee:</strong> Guaranteed replacement or full refund if not delivered within 30 business days.</span>
              </li>
            </ul>
          </Reveal>

          <Reveal variant="up" delay={0.15} className="bg-slate-900 p-6 rounded-2xl border border-sky-500/20 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🛡️</span>
              <h3 className="font-heading uppercase text-white text-lg">Returns & Money Back Guarantee</h3>
            </div>
            <ul className="text-xs text-slate-300 flex flex-col gap-2.5 border-t border-slate-800 pt-4">
              <li className="flex items-start gap-2">
                <span className="text-sky-400 font-bold">•</span>
                <span><strong>30-Day Change of Mind:</strong> Return accepted within 30 days of arrival.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-400 font-bold">•</span>
                <span><strong>Faulty/Damaged Guarantee:</strong> Immediate free replacement or full refund.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-sky-400 font-bold">•</span>
                <span><strong>Customer Support:</strong> Email <strong>tarikoorloff1@gmail.com</strong> for assistance.</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-16">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-10">
          <Reveal variant="fade" className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-400 block mb-1">Cabin Accessories</span>
            <h2 className="text-2xl sm:text-3xl font-heading uppercase text-white">Complete Your Summer Setup</h2>
            <p className="text-xs text-slate-400 mt-1">Popular summer drive add-ons with direct checkout.</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADDONS.map((item, idx) => (
              <Reveal key={idx} variant="up" delay={idx * 0.1} className="bg-slate-950 rounded-xl p-5 border border-slate-800 flex flex-col gap-4">
                <div className="aspect-4/3 w-full overflow-hidden rounded-lg bg-slate-900">
                  <img src={item.imageSrc} alt={item.title} className="size-full object-cover" />
                </div>
                <div className="flex flex-col gap-2 flex-grow">
                  <h3 className="font-heading uppercase text-white text-sm leading-snug">{item.title}</h3>
                  <div className="text-sky-300 font-extrabold text-sm">{item.price}</div>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">{item.description}</p>
                </div>
                <a
                  href={item.checkoutUrl}
                  className="w-full py-3 px-4 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg text-center transition-colors mt-auto"
                >
                  Buy Add-on — {item.price}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Product FAQ Section */}
      <section className="py-16 bg-slate-950 border-t border-slate-800">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-10">
          <Reveal variant="fade" className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-400 block mb-1">Got Questions?</span>
            <h2 className="text-2xl sm:text-3xl font-heading uppercase text-white">Frequently Asked Questions</h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
            {FAQS.map((faq, idx) => (
              <Reveal key={idx} variant="up" delay={idx * 0.08} className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col gap-2">
                <h3 className="font-heading uppercase text-white text-sm leading-snug">{faq.q}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{faq.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Sticky Buy Now Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 p-3 bg-slate-950/95 backdrop-blur border-t border-sky-400/30 md:hidden flex items-center justify-between shadow-2xl">
        <div className="min-w-0 pr-2">
          <div className="text-[10px] text-sky-300 font-bold uppercase tracking-wider truncate">
            {selectedPackage.name}
          </div>
          <div className="text-white font-extrabold text-sm">
            {selectedPackage.price} <span className="text-[10px] text-sky-200 font-normal">Free AU Shipping</span>
          </div>
        </div>
        <a
          href={selectedPackage.checkoutUrl}
          className="py-2.5 px-4 text-xs font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-lg shadow-md shrink-0 uppercase tracking-wider"
        >
          Buy Now →
        </a>
      </div>
    </div>
  );
}