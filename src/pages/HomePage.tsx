import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import PricingLineColumns from "@/components/sections/pricing/PricingLineColumns";
import AddonsGrid from "@/components/sections/features/AddonsGrid";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";
import SocialProofChequerBoard from "@/components/sections/social-proof/SocialProofChequerBoard";
import ContactGhostWordCard from "@/components/sections/contact/ContactGhostWordCard";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="Drive without scorching your back"
          description="Breathable seat covers built specifically for hot Australian summer days. Stay cool, dry, and comfortable on every commute."
          stats={[]}
          imageSrc="https://img.b2bpic.net/free-photo/beige-interior-decoration-luxurious-car_181624-25274.jpg"
          imageAlt="beige leather car seats"
          primaryButton={{
            text: "Buy 1 Seat",
            href: "#pricing-line-columns"
          }}
          secondaryButton={{
            text: "Read FAQ",
            href: "#faq-highlight-rows"
          }}
        />
      </div>

      <div id="pricing-line-columns" data-webild-section="PricingLineColumns" data-webild-section-id="PricingLineColumns-1" data-section="pricing-line-columns">
        <PricingLineColumns
          title="Pick your seat package"
          ariaLabel="Car seat cover pricing options"
          items={[
            {
              name: "1 Seat",
              price: "A$159",
              description: "Single driver seat coverage engineered for Australia's scorching summer heat.",
              features: [
                "3D breathable airflow mesh matrix",
                "Heat-blocking UV barrier layer",
                "Non-slip silicone grip backing",
                "Universal fit for sedans, SUVs & utes"
              ],
              cta: {
                text: "Buy 1 Seat",
                href: "#contact"
              },
              featured: false
            },
            {
              name: "2 Seats (Driver + Passenger)",
              price: "A$289",
              label: "Best value — save A$29",
              description: "Complete front seat protection for both driver and passenger.",
              features: [
                "Full driver + passenger seat pair",
                "3D breathable airflow mesh matrix",
                "Heat-blocking UV barrier layer",
                "Fast local Australian dispatch"
              ],
              cta: {
                text: "Buy 2 Seats",
                href: "#contact"
              },
              featured: true
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="AddonsGrid" data-webild-section-id="AddonsGrid-1" data-section="services">
        <AddonsGrid
          title="Summer drive add-ons"
          description="Essential cabin accessories built to keep your vehicle organised, comfortable, and fresh during hot Australian summer heat."
          items={[
            {
              title: "Memory Foam Headrest Pillow",
              price: "A$49.95",
              description: "Ergonomic memory foam neck support wrapped in breathable cooling mesh fabric to relieve neck strain.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-pregnant-woman-laying-home_23-2150232885.jpg",
              imageAlt: "Memory foam pillow support",
              badge: "Summer Comfort",
              cta: {
                text: "Buy Pillow — A$49.95",
                href: "#contact"
              }
            },
            {
              title: "Seat Gap Organiser",
              price: "A$59.95",
              description: "Stops phones, coins, and keys from slipping down the seat gap while providing handy bottle holders.",
              imageSrc: "https://img.b2bpic.net/free-photo/luggage-seen-from-rear-car-window_23-2150934350.jpg",
              imageAlt: "Car seat storage organiser",
              badge: "Cabin Essential",
              cta: {
                text: "Buy Organiser — A$59.95",
                href: "#contact"
              }
            },
            {
              title: "Record Player Vent Diffuser",
              price: "A$34.95",
              description: "Retro turntable diffuser that spins with your car's AC airflow to keep your interior smelling crisp.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-dusting_23-2149172887.jpg",
              imageAlt: "Record player vent diffuser",
              badge: "Popular Gift",
              cta: {
                text: "Buy Diffuser — A$34.95",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="features" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="features" data-scene>
        <FeaturesRideAlongRows
          title="Engineered for heat relief"
          items={[
            {
              title: "Airflow Mesh Fabric",
              description: "3D open weave structure allows air to circulate freely behind your back and legs.",
              meta: "Cooling Tech",
              href: "#features",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-perforated-fabric_23-2149894419.jpg",
              imageAlt: "Close up on perforated fabric"
            },
            {
              title: "Universal Australian Fit",
              description: "Secures effortlessly around headrests and seat bases for sedans, SUVs, and utes.",
              meta: "Easy Setup",
              href: "#features",
              imageSrc: "https://img.b2bpic.net/free-photo/black-interior-details-modern-luxury-car_181624-33049.jpg",
              imageAlt: "empty luxury car leather seats"
            }
          ]}
          viewText="Explore"
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="Tested in Australian summer heat"
          ariaLabel="Customer reviews for CoolDrive seat covers"
          interval={6000}
          items={[
            {
              quote: "These covers are an *absolute lifesaver* during Queensland summer. No more scorching leather or sticky backs on afternoon runs.",
              name: "James Morales",
              role: "Perth Driver",
              imageSrc: "https://img.b2bpic.net/free-photo/man-driving-fast-motion-blur-highway-sunset-travel_169016-68644.jpg",
              imageAlt: "Man driving fast motion blur on highway sunset travel"
            },
            {
              quote: "Installing the 2 seats set took five minutes. They stay *remarkably cool* even when parked under direct sun in Brisbane.",
              name: "Jessica Ramirez",
              role: "Brisbane Commuter",
              imageSrc: "https://img.b2bpic.net/free-photo/pretty-blonde-girl-tulle-skirt-is-sitting-car-parking-she-is-smiling_197531-2533.jpg",
              imageAlt: "Pretty blonde girl in tulle skirt is sitting in car on parking. She is smiling ."
            },
            {
              quote: "The breathable mesh keeps my back completely dry on long trips. Best *summer upgrade* I have bought for my vehicle.",
              name: "Chloe Price",
              role: "Road Tripper, NSW",
              imageSrc: "https://img.b2bpic.net/free-photo/moving-backwards-ute-girl-with-black-hair-trying-her-brand-new-expensive-car-automobile-salon_146671-16083.jpg",
              imageAlt: "Moving backwards. ute girl with black hair trying her brand new expensive car in the automobile salon"
            },
            {
              quote: "The memory foam pillow and seat covers made our coastal drive *so comfortable*. No burning heat through the fabric.",
              name: "Jordan Brooks",
              role: "Daily Driver, SA",
              imageSrc: "https://img.b2bpic.net/free-photo/person-traveling-by-electric-car_23-2149362849.jpg",
              imageAlt: "Person traveling by electric car"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Before you buy"
          ariaLabel="Frequently Asked Questions"
          items={[
            {
              title: "Are they easy to install?",
              description: "Yes. Fasten the top strap over your headrest, slide the mid-anchors into the seat crease, and hook the base."
            },
            {
              title: "Does it fit all cars?",
              description: "They feature universal sizing compatible with standard Australian sedans, hatchbacks, SUVs, and utes."
            },
            {
              title: "Is it machine washable?",
              description: "We recommend a gentle hand wash or spot clean with mild soap to protect the cooling mesh matrix."
            },
            {
              title: "How long for shipping?",
              description: "Orders are processed quickly and dispatched within 48 hours to addresses across Australia."
            }
          ]}
        />
      </div>

      <div id="social-proof-chequer-board-1" data-webild-section="SocialProofChequerBoard" data-webild-section-id="SocialProofChequerBoard-1" data-section="social-proof-chequer-board-1">
        <SocialProofChequerBoard
          title="Built for summer driving"
          description="Design details aimed directly at keeping interior temperatures tolerable."
          items={[
            {
              name: "Airflow Mesh"
            },
            {
              name: "UV Shield"
            },
            {
              name: "Anti-Slip"
            },
            {
              name: "Ergonomic"
            },
            {
              name: "Universal Fit"
            },
            {
              name: "Heat Control"
            },
            {
              name: "Fast Setup"
            },
            {
              name: "Cool Touch"
            },
            {
              name: "Sweat Proof"
            },
            {
              name: "Sun Guard"
            },
            {
              name: "Quick Clean"
            },
            {
              name: "Durable Weave"
            }
          ]}
          cta={{
            text: "Shop Covers",
            href: "#pricing-line-columns"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactGhostWordCard" data-webild-section-id="ContactGhostWordCard-1" data-section="contact">
        <ContactGhostWordCard
          title="Need help choosing seat covers?"
          description="Have questions about seat dimensions or vehicle fit? Send a message to our Perth support team."
          ghostWord="Support"
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Email address",
            message: "Your message"
          }}
          submitText="Send message"
          successText="Thank you. Our Perth team will get back to you shortly."
          sendingText="Sending..."
          errorText="Not sent. Please try again."
        />
      </div>
    </>
  );
}
