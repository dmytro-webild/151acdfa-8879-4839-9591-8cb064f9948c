import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import PricingLineColumns from "@/components/sections/pricing/PricingLineColumns";
import AddonsGrid from "@/components/sections/features/AddonsGrid";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import SocialProofChequerBoard from "@/components/sections/social-proof/SocialProofChequerBoard";
import ContactGhostWordCard from "@/components/sections/contact/ContactGhostWordCard";
import Reveal from "@/components/kit/Reveal";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          loader={false}
          title="No more sweaty back after a drive."
          description="Built-in fans in the seat and backrest pull air through the seat, so the parts of you touching the seat stay dry, even after the car has been baking in the sun."
          stats={[]}
          imageSrc="https://cdn.shopify.com/s/files/1/1021/3369/4769/files/147963e5-8f48-4155-a45c-60ecdd08b960.jpg?_wi=1"
          imageAlt="CalmCruise Ventilated Seat Cover"
          galleryImages={[
            "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/147963e5-8f48-4155-a45c-60ecdd08b960.jpg",
            "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/429e73bc-8cb6-4488-bd43-6284c63fd8ec.jpg",
            "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/076765bf-30d1-486c-bb80-191c117ff311.jpg",
            "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/0506712b-e756-461e-a6db-9b24a683bb1d.jpg"
          ]}
          primaryButton={{
            text: "Buy 1 Seat — A$129",
            href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796151836977:1"
          }}
          secondaryButton={{
            text: "Buy 2 Seats — A$229",
            href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796151869745:1"
          }}
          productPageLink={{
            text: "View Full Product Page",
            href: "/products/ventilated-seat-cover"
          }}
          trustBarText="Free tracked shipping Australia-wide · 30-day returns · Secure checkout"
          installSteps={[
            {
              step: "01",
              title: "Built-in Dual Fans",
              desc: "Fans in seat and backrest move air where you actually sweat."
            },
            {
              step: "02",
              title: "12V Socket Power",
              desc: "Plugs into 12V socket — no install, no tools required."
            },
            {
              step: "03",
              title: "Straps on in 2 Mins",
              desc: "Fast setup that stays firmly put on leather or cloth seats."
            },
            {
              step: "04",
              title: "Fits Cars, Utes & SUVs",
              desc: "Universal fit made specifically for Aussie summer driving."
            }
          ]}
        />
      </div>

      <div id="pricing-line-columns" data-webild-section="PricingLineColumns" data-webild-section-id="PricingLineColumns-1" data-section="pricing-line-columns">
        <PricingLineColumns
          title="Choose your seat package"
          ariaLabel="CalmCruise Seat Cover Packages"
          items={[
            {
              name: "1 Seat",
              price: "A$129",
              description: "Single CalmCruise™ Ventilated Seat Cover for driver comfort during hot Australian summers.",
              features: [
                "Built-in fans in seat and backrest move air where you sweat",
                "Plugs into your 12V socket — no install, no tools needed",
                "Adjustable fan speeds for custom airflow",
                "Straps on in 2 minutes, stays put on leather or cloth",
                "Fits most cars, utes and SUVs across Australia",
                "Free tracked shipping Australia-wide"
              ],
              cta: {
                text: "Buy 1 Seat — A$129",
                href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796151836977:1"
              },
              featured: false
            },
            {
              name: "2 Seats (Driver + Passenger)",
              price: "A$229",
              label: "Best value — save A$29",
              description: "Complete front seat pair protection so both driver and passenger stay cool and dry.",
              features: [
                "Full driver + passenger seat pair (2 covers)",
                "Built-in fans in seat and backrest on both covers",
                "Plugs into your 12V socket — no install, no tools needed",
                "Adjustable fan speeds",
                "Straps on in 2 minutes, stays put on leather or cloth",
                "Fits most cars, utes and SUVs across Australia",
                "Free tracked shipping Australia-wide"
              ],
              cta: {
                text: "Buy 2 Seats — A$229",
                href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796151869745:1"
              },
              featured: true
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="AddonsGrid" data-webild-section-id="AddonsGrid-1" data-section="services">
        <AddonsGrid
          title="Summer drive add-ons"
          description="Essential cabin accessories built to keep your vehicle organized, comfortable, and fresh during hot Australian summer heat."
          items={[
            {
              title: "CalmCruise Memory Foam Headrest Pillow",
              price: "A$49.95",
              description: "Ergonomic memory foam neck support wrapped in breathable cooling mesh fabric to relieve neck strain.",
              imageSrc: "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/87e8e7ae-dad7-4bd6-a052-a338e7a1bbf8.png?_wi=1",
              imageAlt: "CalmCruise Memory Foam Headrest Pillow",
              badge: "Summer Comfort",
              cta: {
                text: "Buy Pillow — A$49.95",
                href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796535288113:1"
              }
            },
            {
              title: "CalmCruise Seat Gap Organiser (Driver + Passenger)",
              price: "A$59.95",
              description: "Stops phones, coins, and keys from slipping down the seat gap while providing handy bottle holders.",
              imageSrc: "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/88980af9-928c-4da7-89f4-22519ee23877.jpg?_wi=1",
              imageAlt: "CalmCruise Seat Gap Organiser (Driver + Passenger)",
              badge: "Cabin Essential",
              cta: {
                text: "Buy Organiser — A$59.95",
                href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796535419185:1"
              }
            },
            {
              title: "CalmCruise Record Player Vent Diffuser",
              price: "A$34.95",
              description: "Retro turntable diffuser that spins with your car's AC airflow to keep your interior smelling crisp.",
              imageSrc: "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/1617529925100.jpg?_wi=1",
              imageAlt: "CalmCruise Record Player Vent Diffuser",
              badge: "Popular Gift",
              cta: {
                text: "Buy Diffuser — A$34.95",
                href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796535550257:1"
              }
            }
          ]}
        />
      </div>

      <div id="features" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="features" data-scene>
        <FeaturesRideAlongRows
          title="Built for Aussie summers"
          items={[
            {
              title: "Built-in Dual Fans",
              description: "Built-in fans in the seat and backrest move air where you actually sweat, keeping you dry even on 40°C days.",
              meta: "Ventilated Tech",
              href: "#pricing-line-columns",
              imageSrc: "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/147963e5-8f48-4155-a45c-60ecdd08b960.jpg?_wi=2",
              imageAlt: "Built-in Dual Fans Ventilated Seat Cover"
            },
            {
              title: "12V Socket Power — No Tools Required",
              description: "Plugs straight into your vehicle's 12V socket. No installation tools or wiring needed.",
              meta: "Plug & Play",
              href: "#pricing-line-columns",
              imageSrc: "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/429e73bc-8cb6-4488-bd43-6284c63fd8ec.jpg",
              imageAlt: "12V Plug and Play Power"
            },
            {
              title: "Straps on in 2 Minutes",
              description: "Quick-strap system secures over headrests and seat bases. Stays put on leather or cloth seats.",
              meta: "2-Min Setup",
              href: "#pricing-line-columns",
              imageSrc: "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/076765bf-30d1-486c-bb80-191c117ff311.jpg",
              imageAlt: "Quick Strap Installation"
            },
            {
              title: "Fits Most Cars, Utes & SUVs",
              description: "Designed for Australian driving conditions — perfect for daily commutes, school runs, long road trips, and work utes.",
              meta: "Universal AU Fit",
              href: "#pricing-line-columns",
              imageSrc: "https://cdn.shopify.com/s/files/1/1021/3369/4769/files/0506712b-e756-461e-a6db-9b24a683bb1d.jpg",
              imageAlt: "Fits Cars Utes and SUVs"
            }
          ]}
          viewText="Order Now"
        />
      </div>

      {/* Store Shipping & Guarantee Policies */}
      <section id="shipping-policy" className="py-16 bg-slate-50 border-y border-sky-100">
        <div className="mx-auto w-[var(--container)] flex flex-col gap-10">
          <Reveal variant="fade" className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2 block">Store Policies</span>
            <h2 className="text-[length:var(--text-h2)] font-heading uppercase text-slate-900">Shipping & Guarantee Policy</h2>
            <p className="text-sm text-slate-600 mt-2">Free tracked shipping to every Australian address, priced in AUD.</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal variant="up" delay={0.1} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-10 rounded-lg bg-sky-100 text-sky-700 items-center justify-center font-bold text-lg">🚚</span>
                <h3 className="text-lg font-heading uppercase text-slate-900">Shipping Policy</h3>
              </div>
              <ul className="text-sm text-slate-700 flex flex-col gap-2 border-t border-slate-100 pt-3">
                <li className="flex items-start gap-2">
                  <span className="text-sky-600 font-bold">•</span>
                  <span><strong>Free Tracked Shipping:</strong> On all orders within Australia.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-600 font-bold">•</span>
                  <span><strong>Dispatch Time:</strong> Orders are dispatched in 1–3 business days.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-600 font-bold">•</span>
                  <span><strong>Arrival Time:</strong> Standard Australia-wide arrival is 2–4 weeks.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-600 font-bold">•</span>
                  <span><strong>30 Business Day Guarantee:</strong> Guaranteed replacement or full refund if not delivered within 30 business days.</span>
                </li>
              </ul>
            </Reveal>

            <Reveal variant="up" id="returns-policy" delay={0.2} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-10 rounded-lg bg-sky-100 text-sky-700 items-center justify-center font-bold text-lg">🛡️</span>
                <h3 className="text-lg font-heading uppercase text-slate-900">Returns Policy</h3>
              </div>
              <ul className="text-sm text-slate-700 flex flex-col gap-2 border-t border-slate-100 pt-3">
                <li className="flex items-start gap-2">
                  <span className="text-sky-600 font-bold">•</span>
                  <span><strong>Faulty or Damaged Items:</strong> Replaced or fully refunded immediately.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-600 font-bold">•</span>
                  <span><strong>Change of Mind:</strong> Returns accepted within 30 days of delivery.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky-600 font-bold">•</span>
                  <span><strong>Easy Support:</strong> Contact us at <strong>tarikoorloff1@gmail.com</strong> for swift assistance.</span>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Frequently asked questions"
          ariaLabel="CalmCruise Frequently Asked Questions"
          items={[
            {
              title: "Do you ship across Australia?",
              description: "Yes, we ship to Australia only with free tracked shipping on every order. All prices are in AUD."
            },
            {
              title: "How long does shipping take?",
              description: "Orders are dispatched within 1-3 business days. Arrival takes 2-4 weeks across Australia, backed by our 30 business day replacement or refund guarantee."
            },
            {
              title: "How does the ventilated seat cover work?",
              description: "Built-in fans in the seat and backrest pull air through the seat so the parts of you touching the seat stay dry, even after your car has been baking in the sun."
            },
            {
              title: "How is it powered?",
              description: "It plugs directly into your car's 12V socket. No installation tools or custom wiring required."
            },
            {
              title: "Will it fit my vehicle?",
              description: "Yes, it features a universal fit that works with most cars, utes, and SUVs across Australia. It straps on securely in under 2 minutes and stays put on leather or cloth."
            },
            {
              title: "What is your returns policy?",
              description: "Faulty or damaged items are replaced or refunded promptly. We also accept change of mind returns within 30 days. Email tarikoorloff1@gmail.com for support."
            }
          ]}
        />
      </div>

      <div id="social-proof-chequer-board-1" data-webild-section="SocialProofChequerBoard" data-webild-section-id="SocialProofChequerBoard-1" data-section="social-proof-chequer-board-1">
        <SocialProofChequerBoard
          title="Engineered for Aussie heat relief"
          description="Design details focused on keeping your back and legs cool on summer drives."
          items={[
            {
              name: "Dual Built-in Fans"
            },
            {
              name: "12V Socket Power"
            },
            {
              name: "2-Minute Install"
            },
            {
              name: "Fits Cars, Utes & SUVs"
            },
            {
              name: "Leather & Cloth Safe"
            },
            {
              name: "Adjustable Speeds"
            },
            {
              name: "Free AU Shipping"
            },
            {
              name: "30-Day Returns"
            },
            {
              name: "30-Day Guarantee"
            },
            {
              name: "No Tools Required"
            },
            {
              name: "Commutes & Ute Work"
            },
            {
              name: "Prices in AUD"
            }
          ]}
          cta={{
            text: "Buy 1 Seat — A$129",
            href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796151836977:1"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactGhostWordCard" data-webild-section-id="ContactGhostWordCard-1" data-section="contact">
        <ContactGhostWordCard
          title="Contact CalmCruise support"
          description="Have questions about product fitment, shipping, or returns? Email us at tarikoorloff1@gmail.com or send a message below."
          ghostWord="CalmCruise"
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Email address",
            message: "Your message"
          }}
          submitText="Send message"
          successText="Thank you for reaching out. We will reply to your inquiry shortly."
          sendingText="Sending message..."
          errorText="Not sent. Please try again or email tarikoorloff1@gmail.com."
        />
      </div>
    </>
  );
}