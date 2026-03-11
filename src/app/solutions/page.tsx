import type { Metadata } from "next";
import Image from "next/image";
import { CTAButton } from "@/components/CTAButton";
import { SectionHeading } from "@/components/SectionHeading";
import {
  Hotel,
  Flag,
  Ticket,
  Users,
  CreditCard,
  UtensilsCrossed,
  ArrowRight,
  Building,
  CheckCircle,
  Puzzle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Guest Serv offers modular hospitality solutions for hotels, golf courses, attractions, membership clubs, retail, and food & beverage operations. Pick only the modules you need.",
  openGraph: {
    title: "Solutions | Guest Serv",
    description:
      "Modular hospitality management for every sector. Hotels, golf courses, attractions, membership clubs, and more.",
    url: "https://guestserv.com/solutions",
  },
  alternates: {
    canonical: "https://guestserv.com/solutions",
  },
};

const solutions = [
  {
    icon: Hotel,
    title: "Hotels & Resorts",
    module: "PMS Module",
    description:
      "A full-featured property management system that streamlines front-desk operations and gives your team a single view of every guest stay, from first booking to final checkout.",
    features: [
      "Room reservations with real-time availability",
      "Express check-in and check-out workflows",
      "Housekeeping task assignment and tracking",
      "Integrated billing with folio management",
    ],
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Luxury hotel lobby with warm ambient lighting",
  },
  {
    icon: Flag,
    title: "Golf Courses",
    module: "Tee Sheet Module",
    description:
      "Purpose-built tee sheet and course management tools that keep your greens running on schedule and your members coming back for more rounds.",
    features: [
      "Drag-and-drop tee time scheduling",
      "Tournament setup and leaderboard tracking",
      "Course condition and maintenance logs",
      "Pro shop integration and lesson booking",
    ],
    image:
      "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Lush green golf course fairway at sunrise",
  },
  {
    icon: Ticket,
    title: "Attractions & Tours",
    module: "Experience Booking Module",
    description:
      "Sell more tickets, manage capacity in real time, and deliver seamless guest experiences whether you operate a theme park, museum, or guided tour company.",
    features: [
      "Online and on-site ticketing with QR codes",
      "Time-slot scheduling and session management",
      "Real-time capacity and crowd control tools",
      "Multi-channel distribution and reseller portals",
    ],
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Visitors enjoying a vibrant attraction experience",
  },
  {
    icon: Users,
    title: "Membership & Loyalty",
    module: "Membership Module",
    description:
      "Build lasting guest relationships with flexible membership tiers, automated renewals, and loyalty programmes that drive repeat visits and revenue.",
    features: [
      "Member profiles with activity history",
      "Automated renewal reminders and billing",
      "Tiered loyalty programme management",
      "Member-exclusive offers and communications",
    ],
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Happy guests enjoying a membership experience",
  },
  {
    icon: CreditCard,
    title: "Ticketing & Retail",
    module: "POS Module",
    description:
      "A fast, reliable point-of-sale system designed for hospitality retail environments, from gift shops and pro shops to box-office counters.",
    features: [
      "Intuitive touch-screen point-of-sale interface",
      "Real-time transaction tracking and reporting",
      "Inventory management with low-stock alerts",
      "Multi-location and multi-terminal support",
    ],
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Modern point-of-sale terminal in a retail environment",
  },
  {
    icon: UtensilsCrossed,
    title: "Food & Beverage",
    module: "F&B / KDS Module",
    description:
      "From order entry to kitchen display, manage your entire food and beverage operation with speed and accuracy so guests never wait longer than they should.",
    features: [
      "Digital order management for dine-in and takeaway",
      "Kitchen display system with priority routing",
      "Menu engineering and recipe costing tools",
      "Tab and table management with split billing",
    ],
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Restaurant kitchen with chefs preparing dishes",
  },
];

export default function SolutionsPage() {
  return (
    <>
      {/* Hero / Intro Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-teal-50/30 to-brand-beige/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-gold">
              Industry Solutions
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-brand-charcoal sm:text-5xl lg:text-6xl">
              One Size Fits None &ndash; and That&apos;s Why Guest Serv is{" "}
              <span className="text-brand-teal">Modular</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 sm:text-xl leading-relaxed">
              Every hospitality business is different. A boutique hotel has
              different needs than a championship golf club, and a theme park
              operates nothing like a members-only lounge. Guest Serv&apos;s
              modular architecture lets you pick only the capabilities you need
              today &ndash; and snap on more as you grow &ndash; so you never
              pay for features that sit unused.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton size="lg">
                Book a Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </CTAButton>
              <CTAButton href="/features" variant="outline" size="lg">
                View All Features
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Sector-by-Sector Solutions */}
      <section
        className="py-16 sm:py-20 bg-white"
        aria-labelledby="solutions-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Sector-by-Sector Solutions"
            subtitle="Each module is purpose-built for its industry, yet every module shares data seamlessly through the Guest Serv platform."
          />

          <div className="mt-16 space-y-20">
            {solutions.map((solution, index) => {
              const isReversed = index % 2 !== 0;
              return (
                <div
                  key={solution.title}
                  className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
                >
                  {/* Image */}
                  <div
                    className={`relative rounded-2xl overflow-hidden shadow-xl ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={solution.image}
                      alt={solution.imageAlt}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className={isReversed ? "lg:order-1" : ""}>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-brand-teal/10 rounded-lg flex items-center justify-center">
                        <solution.icon className="h-6 w-6 text-brand-teal" />
                      </div>
                      <span className="text-sm font-semibold uppercase tracking-wide text-brand-gold">
                        {solution.module}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold text-brand-charcoal sm:text-3xl">
                      {solution.title}
                    </h3>
                    <p className="mt-3 text-gray-600 text-lg leading-relaxed">
                      {solution.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {solution.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-brand-teal shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <CTAButton href="/contact" variant="outline" size="sm">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </CTAButton>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modular Advantage Cross-sell Section */}
      <section className="py-16 sm:py-20 bg-gray-50" aria-labelledby="modular-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-12 h-12 bg-brand-teal/10 rounded-lg flex items-center justify-center">
                <Puzzle className="h-6 w-6 text-brand-teal" />
              </div>
              <h2 className="mt-5 text-3xl font-bold text-brand-charcoal sm:text-4xl">
                The Modular Advantage
              </h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                Most hospitality platforms force you into an all-or-nothing
                commitment. Guest Serv is different. Start with the modules your
                business needs right now, then activate additional capabilities
                as your operation evolves &ndash; with zero data migration and
                zero downtime.
              </p>
              <div className="mt-8 space-y-5">
                {[
                  {
                    icon: Building,
                    title: "Mix & Match Modules",
                    text: "Combine any modules to build a platform that fits your exact operation, whether you run one site or twenty.",
                  },
                  {
                    icon: ArrowRight,
                    title: "Seamless Data Flow",
                    text: "Every module shares a single guest profile and financial ledger, so data is always consistent and up to date.",
                  },
                  {
                    icon: CreditCard,
                    title: "One Invoice, One Vendor",
                    text: "Simplify procurement with a single contract, a single support team, and transparent per-module pricing.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-brand-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-charcoal">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-gray-600 text-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual: Module grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {solutions.map((solution) => (
                <div
                  key={solution.title}
                  className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-teal/30 transition-all text-center"
                >
                  <div className="w-10 h-10 bg-brand-teal/10 rounded-lg flex items-center justify-center mx-auto">
                    <solution.icon className="h-5 w-5 text-brand-teal" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-brand-charcoal">
                    {solution.title}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {solution.module}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-teal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Build Your Perfect Platform?
          </h2>
          <p className="mt-4 text-lg text-teal-100 max-w-2xl mx-auto">
            Tell us which sectors you operate in and we&apos;ll show you exactly
            which modules fit &ndash; no obligation, no pressure.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton href="/contact" variant="secondary" size="lg">
              Book a Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </CTAButton>
            <CTAButton href="/pricing" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-teal">
              View Pricing
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
