import type { Metadata } from "next";
import { CTAButton } from "@/components/CTAButton";
import { SectionHeading } from "@/components/SectionHeading";
import { Check, ArrowRight, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Transparent Pricing | Guest Serv Hospitality Software",
  description:
    "Simple, scalable pricing for hospitality management software. Choose the plan that fits your property — from boutique B&Bs to enterprise hotel chains.",
};

const tiers = [
  {
    name: "Essentials",
    audience: "For small properties",
    price: "Contact for quote",
    priceNote: "Starting at",
    popular: false,
    features: [
      "Core modules: Finance, Operations, CRM",
      "1 property",
      "Up to 10 users",
      "Email support",
      "Cloud-hosted & secure",
      "Monthly software updates",
    ],
    cta: "Get a Quote",
    ctaVariant: "outline" as const,
  },
  {
    name: "Professional",
    audience: "For mid-size hotels",
    price: "Contact for quote",
    priceNote: "Custom pricing",
    popular: true,
    features: [
      "Core modules + 2 add-on modules",
      "Up to 5 properties",
      "Up to 50 users",
      "Priority email & chat support",
      "Guided onboarding included",
      "Quarterly business reviews",
      "API access",
    ],
    cta: "Get a Quote",
    ctaVariant: "primary" as const,
  },
  {
    name: "Enterprise",
    audience: "For chains & groups",
    price: "Custom",
    priceNote: "Tailored to your needs",
    popular: false,
    features: [
      "All modules included",
      "Unlimited properties",
      "Unlimited users",
      "Dedicated account manager",
      "24/7 phone & email support",
      "Custom integrations & API",
      "On-site training available",
      "SLA guarantees",
    ],
    cta: "Contact Sales",
    ctaVariant: "secondary" as const,
  },
];

const addOnModules = [
  {
    name: "Revenue Management",
    description:
      "Dynamic pricing, demand forecasting, and yield optimisation to maximise RevPAR.",
  },
  {
    name: "Housekeeping & Maintenance",
    description:
      "Room assignment automation, inspection checklists, and preventive maintenance scheduling.",
  },
  {
    name: "Guest Experience",
    description:
      "Pre-arrival communications, in-stay requests, post-stay surveys, and loyalty programme management.",
  },
  {
    name: "Reporting & Analytics",
    description:
      "Advanced dashboards, custom reports, benchmarking, and data export for BI tools.",
  },
  {
    name: "Channel Manager",
    description:
      "Two-way sync with OTAs, direct booking engine, and rate parity monitoring.",
  },
  {
    name: "Events & Conferencing",
    description:
      "Banquet and meeting room bookings, event billing, and catering management.",
  },
];

const faqs = [
  {
    question: "How does your pricing work?",
    answer:
      "Our pricing is based on the number of properties, users, and add-on modules you need. Every plan includes our three core modules — Finance, Operations, and CRM. We provide a custom quote tailored to your specific requirements so you only pay for what you use.",
  },
  {
    question: "Can I add modules later as my business grows?",
    answer:
      "Absolutely. You can add modules at any time without disrupting your existing setup. Our platform is designed to scale with you — simply contact your account manager or our support team to activate new modules.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Security is foundational to everything we build. We use enterprise-grade encryption at rest and in transit, SOC 2-compliant infrastructure, role-based access controls, and regular third-party security audits. Your data is always yours.",
  },
  {
    question: "Can you help migrate data from our current system?",
    answer:
      "Yes. Our Professional and Enterprise plans include guided data migration. We work with your team to map, clean, and import your historical data so you can hit the ground running with zero downtime.",
  },
  {
    question: "Do you offer a free demo?",
    answer:
      "We do. Book a personalised demo and one of our hospitality specialists will walk you through the platform using scenarios relevant to your property type and size. No commitment required.",
  },
  {
    question: "Are there long-term contracts?",
    answer:
      "We offer both monthly and annual billing. Annual plans come with a discount. There are no hidden fees, and you can upgrade or downgrade your plan at any time.",
  },
];

export default function PricingPage() {
  return (
    <main>
      {/* Hero / Intro */}
      <section className="bg-brand-charcoal py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Simple, scalable pricing to fit your business
          </h1>
          <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">
            Every plan includes our core platform — Finance, Operations, and
            CRM. Add the modules you need as you grow, and never pay for what
            you don&apos;t use.
          </p>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative flex flex-col rounded-2xl bg-white p-8 shadow-lg ring-1 ${
                  tier.popular
                    ? "ring-2 ring-brand-teal scale-[1.02]"
                    : "ring-gray-200"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center rounded-full bg-brand-teal px-4 py-1 text-sm font-semibold text-white">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-brand-charcoal">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{tier.audience}</p>
                </div>

                <div className="mb-8">
                  <p className="text-sm text-gray-500">{tier.priceNote}</p>
                  <p className="mt-1 text-3xl font-bold text-brand-charcoal">
                    {tier.price}
                  </p>
                </div>

                <ul className="mb-8 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <CTAButton
                  href="/contact"
                  variant={tier.ctaVariant}
                  size="md"
                  className="w-full"
                >
                  {tier.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </CTAButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-on Modules */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Add-on Modules"
            subtitle="Extend your platform with specialised modules tailored to your operational needs. Available on Professional and Enterprise plans, or individually quoted for Essentials."
            centered
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {addOnModules.map((mod) => (
              <div
                key={mod.name}
                className="rounded-xl border border-gray-200 bg-gray-50 p-6 transition-shadow hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-brand-charcoal">
                  {mod.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {mod.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about our pricing and platform."
            centered
          />

          <div className="mt-14 space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
                  <div>
                    <h3 className="font-semibold text-brand-charcoal">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-charcoal py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Not sure which plan is right?
          </h2>
          <p className="mt-4 text-lg text-gray-300">
            Talk to our team and we&apos;ll recommend the perfect setup for your
            property — no pressure, no obligation.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <CTAButton href="/contact" variant="primary" size="lg">
              Book a Free Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </CTAButton>
            <CTAButton href="/contact" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-charcoal">
              Contact Sales
            </CTAButton>
          </div>
        </div>
      </section>
    </main>
  );
}
