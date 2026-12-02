import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground pb-16 md:pb-0" data-button="yellow" data-card="plain" data-pattern="columns">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="CalmCruise"
          navItems={[
            {
              name: "Home",
              href: "/"
            },
            {
              name: "Seat Cover Page",
              href: "/products/ventilated-seat-cover"
            },
            {
              name: "Packages",
              href: "/#pricing-line-columns"
            },
            {
              name: "Add-ons",
              href: "/#services"
            },
            {
              name: "Features",
              href: "/#features"
            },
            {
              name: "Shipping",
              href: "/#shipping-policy"
            },
            {
              name: "FAQ",
              href: "/#faq-highlight-rows"
            },
            {
              name: "Contact",
              href: "/#contact"
            }
          ]}
          cta={{
            text: "Buy 1 Seat — A$129",
            href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796151836977:1"
          }}
          socials={[]}
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="plain" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="CalmCruise"
          columns={[
            {
              title: "Shop Covers & Add-ons",
              links: [
                {
                  text: "CalmCruise™ Product Page",
                  href: "/products/ventilated-seat-cover"
                },
                {
                  text: "1 Seat Cover — A$129",
                  href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796151836977:1"
                },
                {
                  text: "2 Seats Cover — A$229 (Save A$29)",
                  href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796151869745:1"
                },
                {
                  text: "Memory Foam Headrest Pillow — A$49.95",
                  href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796535288113:1"
                },
                {
                  text: "Seat Gap Organiser — A$59.95",
                  href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796535419185:1"
                },
                {
                  text: "Record Player Vent Diffuser — A$34.95",
                  href: "https://m64y-y75gyx-9u.myshopify.com/cart/57796535550257:1"
                }
              ]
            },
            {
              title: "Store Policies",
              links: [
                {
                  text: "Shipping Policy",
                  href: "/#shipping-policy"
                },
                {
                  text: "Returns & Refund Guarantee",
                  href: "/#returns-policy"
                },
                {
                  text: "Frequently Asked Questions",
                  href: "/#faq-highlight-rows"
                },
                {
                  text: "Contact Support",
                  href: "/#contact"
                }
              ]
            },
            {
              title: "Contact & Info",
              links: [
                {
                  text: "tarikoorloff1@gmail.com",
                  href: "mailto:tarikoorloff1@gmail.com"
                },
                {
                  text: "Australia-Wide Tracked Shipping",
                  href: "/#shipping-policy"
                },
                {
                  text: "30-Day Money Back Guarantee",
                  href: "/#returns-policy"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 CalmCruise Australia. All prices in AUD.",
            href: "/"
          }}
          legalLinks={[
            {
              text: "Shipping Policy",
              href: "/#shipping-policy"
            },
            {
              text: "Returns Policy",
              href: "/#returns-policy"
            }
          ]}
        />
      </footer>

      {/* Sticky Mobile "Buy Now — A$129" Button */}
      <div className="fixed bottom-0 inset-x-0 z-50 p-3 bg-slate-900/95 backdrop-blur border-t border-sky-400/30 md:hidden flex items-center justify-between shadow-2xl">
        <div className="min-w-0 pr-2">
          <div className="text-[10px] text-sky-300 font-bold uppercase tracking-wider truncate">CalmCruise™ Ventilated Seat Cover</div>
          <div className="text-white font-extrabold text-sm flex items-center gap-1.5">
            A$129 <span className="text-[10px] text-sky-200 font-normal">Free AU Tracked Shipping</span>
          </div>
        </div>
        <a
          href="https://m64y-y75gyx-9u.myshopify.com/cart/57796151836977:1"
          className="btn-primary py-2.5 px-4 text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white rounded shadow-md shrink-0"
        >
          Buy Now — A$129
        </a>
      </div>
    </div>
  );
}