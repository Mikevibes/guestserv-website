import type { Metadata } from "next";
import Image from "next/image";
import {
  DollarSign,
  Settings,
  Users,
  CheckCircle2,
  ArrowRight,
  Hotel,
  Landmark,
  MapPin,
  Ship,
} from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore Guest Serv's three core modules — Finance, Operations & CRM — designed for hotels, resorts, attractions, and tour companies. Manage accounting, staff scheduling, guest profiles, and more in one hospitality platform.",
  keywords: [
    "hospitality platform features",
    "hotel finance software",
    "hospitality operations management",
    "guest CRM system",
    "hotel accounting software",
    "staff scheduling hospitality",
    "guest communication platform",
    "multi-property hotel management",
    "hospitality tax compliance",
    "hotel marketing automation",
  ],
  alternates: {
    canonical: "https://guestserv.com/features",
  },
  openGraph: {
    title: "Features | Guest Serv",
    description:
      "Three core modules — Finance, Operations & CRM — everything your hospitality business needs in one integrated platform.",
    url: "https://guestserv.com/features",
  },
};

const modules = [
  {
    id: "finance",
    icon: DollarSign,
    title: "Finance Module",
    tagline: "Complete financial control across every property.",
    description:
      "From day-to-day bookkeeping to multi-property consolidation, the Finance module gives you real-time visibility into revenue, expenses, and profitability — with built-in compliance for every market you operate in.",
    image: {
      src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80",
      alt: "Financial reports and analytics on a modern desk",
    },
    features: [
      "General Ledger with multi-property consolidation",
      "Financial Reporting & Analytics dashboards",
      "Payment Gateway Integration (Stripe, Adyen, and more)",
      "Tax Calculation & Compliance — VAT for UK/Ireland, sales tax for the US",
      "Full Audit Trail & role-based security controls",
    ],
    benefit:
      "Spend less time reconciling spreadsheets and more time making strategic decisions that grow your business.",
  },
  {
    id: "operations",
    icon: Settings,
    title: "Operations Module",
    tagline: "Streamline every aspect of your day-to-day.",
    description:
      "Whether you are managing a 20-room boutique hotel or a multi-site attraction group, the Operations module keeps your facilities, staff, and service standards running like clockwork.",
    image: {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
      alt: "Hotel operations team coordinating at the front desk",
    },
    features: [
      "Facility & Resource Management across properties",
      "Staff Profiles & Scheduling with shift rostering",
      "Maintenance & Service Logs for every asset",
      "Task Management with assignments and progress tracking",
    ],
    benefit:
      "Give your team the tools to work smarter — fewer missed tasks, better handovers, and happier guests.",
  },
  {
    id: "crm",
    icon: Users,
    title: "CRM Module",
    tagline: "Know your guests. Grow your relationships.",
    description:
      "Build a 360-degree view of every guest and business contact. From first enquiry to repeat visit, the CRM module helps you personalise every interaction and turn one-time visitors into loyal advocates.",
    image: {
      src: "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=600&q=80",
      alt: "Guest engagement and communication on digital devices",
    },
    features: [
      "Unified Guest Profiles with stay and preference history",
      "Communication Suite — email, SMS, and in-app messaging",
      "Marketing & Promotions with segmentation and automation",
      "Sales & B2B Pipeline management for groups and corporate",
    ],
    benefit:
      "Deliver personalised experiences at scale and watch your guest satisfaction scores — and repeat bookings — soar.",
  },
];

const industryExtensions = [
  {
    icon: Hotel,
    title: "Hotels & Resorts",
    description: "PMS integration, housekeeping, and revenue management.",
  },
  {
    icon: Landmark,
    title: "Attractions & Theme Parks",
    description: "Ticketing, capacity planning, and visitor flow analytics.",
  },
  {
    icon: MapPin,
    title: "Tour Operators",
    description: "Itinerary building, guide scheduling, and booking management.",
  },
  {
    icon: Ship,
    title: "Cruise & Marine",
    description: "Onboard services, port scheduling, and passenger profiles.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-teal-50/30 to-brand-beige/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold tracking-tight text-brand-charcoal sm:text-5xl lg:text-6xl">
              Three Core Modules.{" "}
              <span className="text-brand-teal">One Powerful Solution.</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 sm:text-xl leading-relaxed">
              Guest Serv brings Finance, Operations &amp; CRM together in a
              single platform purpose-built for hospitality. Every module works
              independently, yet they share data seamlessly &mdash; so your
              teams always have the full picture.
            </p>
            <p className="mt-4 font-serif italic text-brand-charcoal/80 text-lg">
              &ldquo;Stop juggling tools. Start running your business.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Module Breakdowns */}
      {modules.map((mod, index) => {
        const isReversed = index % 2 !== 0;
        const bgClass = index % 2 === 0 ? "bg-white" : "bg-gray-50";

        return (
          <section
            key={mod.id}
            id={mod.id}
            className={`py-16 sm:py-20 ${bgClass}`}
            aria-labelledby={`${mod.id}-heading`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  isReversed ? "lg:[direction:rtl]" : ""
                }`}
              >
                {/* Text Content */}
                <div className={isReversed ? "lg:[direction:ltr]" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-brand-teal/10 rounded-lg flex items-center justify-center">
                      <mod.icon className="h-6 w-6 text-brand-teal" />
                    </div>
                    <h2
                      id={`${mod.id}-heading`}
                      className="text-3xl font-bold text-brand-charcoal sm:text-4xl"
                    >
                      {mod.title}
                    </h2>
                  </div>
                  <p className="text-sm font-semibold text-brand-teal uppercase tracking-wide">
                    {mod.tagline}
                  </p>
                  <p className="mt-4 text-gray-600 text-lg leading-relaxed">
                    {mod.description}
                  </p>

                  {/* Feature List */}
                  <ul className="mt-8 space-y-3">
                    {mod.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-brand-teal shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Benefit Callout */}
                  <div className="mt-8 p-4 bg-brand-beige/30 border-l-4 border-brand-gold rounded-r-lg">
                    <p className="font-serif italic text-brand-charcoal">
                      {mod.benefit}
                    </p>
                  </div>
                </div>

                {/* Image */}
                <div className={isReversed ? "lg:[direction:ltr]" : ""}>
                  <div className="relative rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={mod.image.src}
                      alt={mod.image.alt}
                      width={600}
                      height={400}
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/10 to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Industry-Specific Extensions */}
      <section className="py-16 sm:py-20 bg-gray-50" aria-labelledby="extensions-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Industry-Specific Extensions"
            subtitle="The three core modules cover every hospitality business. Add-on extensions tailor Guest Serv to your exact sector."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industryExtensions.map((ext) => (
              <div
                key={ext.title}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center"
              >
                <div className="mx-auto w-12 h-12 bg-brand-sage/30 rounded-lg flex items-center justify-center">
                  <ext.icon className="h-6 w-6 text-brand-teal" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-brand-charcoal">
                  {ext.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{ext.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <CTAButton href="/solutions" variant="outline" size="md">
              See All Solutions
              <ArrowRight className="ml-2 h-5 w-5" />
            </CTAButton>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-teal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            See the Full Platform in Action
          </h2>
          <p className="mt-4 text-lg text-teal-100 max-w-2xl mx-auto">
            Book a personalised demo and discover how Guest Serv&apos;s Finance,
            Operations &amp; CRM modules can transform the way you run your
            hospitality business.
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
