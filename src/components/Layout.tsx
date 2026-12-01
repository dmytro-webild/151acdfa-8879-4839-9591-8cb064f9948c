import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="yellow" data-card="plain" data-pattern="columns">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="CoolDrive Aus"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Packages",
              href: "#pricing-line-columns"
            },
            {
              name: "Add-ons",
              href: "#services"
            },
            {
              name: "Features",
              href: "#social-proof-chequer-board-1"
            },
            {
              name: "FAQ",
              href: "#faq-highlight-rows"
            }
          ]}
          cta={{
            text: "Shop Covers",
            href: "#pricing-line-columns"
          }}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "Facebook",
              href: "#"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="yellow" data-card="plain" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="CoolDrive Aus"
          columns={[
            {
              title: "Shop",
              links: [
                {
                  text: "Seat Covers",
                  href: "#pricing-line-columns"
                },
                {
                  text: "Summer Add-ons",
                  href: "#services"
                },
                {
                  text: "Why CoolDrive",
                  href: "#social-proof-chequer-board-1"
                },
                {
                  text: "FAQs",
                  href: "#faq-highlight-rows"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Contact Support",
                  href: "#contact"
                },
                {
                  text: "Customer Reviews",
                  href: "#testimonial-highlight-skip"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "hello@cooldrive.com.au",
                  href: "mailto:hello@cooldrive.com.au"
                },
                {
                  text: "+61 8 7100 8920",
                  href: "tel:+61871008920"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 CoolDrive Aus. All rights reserved.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Privacy policy",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
