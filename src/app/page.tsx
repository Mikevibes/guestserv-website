import Image from "next/image";
import Link from "next/link";
import { CTAButton } from "@/components/CTAButton";
import { SectionHeading } from "@/components/SectionHeading";
import {
  DollarSign,
  Settings,
  Users,
  ArrowRight,
  Shield,
  Zap,
  Globe,
  ChevronRight,
} from "lucide-react";

const coreModules = [
  {
    icon: DollarSign,
    title: "Finance",
    tagline: "Stay on top of your finances and compliance.",
    description:
      "Track revenue and expenses in real time, ensure tax compliance, and gain audit-ready records effortlessly.",
  },
  {
    icon: Settings,
    title: "Operations",
    tagline: "Streamline your day-to-day operations.",
    description:
      "Easily schedule staff shifts, manage facilities and equipment, and keep all maintenance logs in one place.",
  },
  {
    icon: Users,
    title: "CRM",
    tagline: "Know and engage your guests.",
    description:
      "Deliver personalised experiences and build loyalty with a 360-degree view of every guest interaction.",
  },
];

const trustStats = [
  { value: "3", label: "Core Modules" },
  { value: "6+", label: "Industry Add-Ons" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "24/7", label: "Expert Support" },
];

const benefits = [
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description: "Full encryption, GDPR compliant, and audit-ready records.",
  },
  {
    icon: Zap,
    title: "Rapid Deployment",
    description:
      "Go live in weeks, not months. Our team handles migration and onboarding.",
  },
  {
    icon: Globe,
    title: "Built for Global Hospitality",
    description:
      "Multi-currency, multi-property, and localised for UK, Ireland & the USA.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-teal-50/30 to-brand-beige/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-brand-charcoal sm:text-5xl lg:text-6xl">
                One Platform to Run Your Entire{" "}
                <span className="text-brand-teal">Hospitality Business</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 sm:text-xl max-w-xl">
                Guest Serv unites Finance, Operations &amp; CRM modules to
                cover every function &ndash; from payments and staff scheduling
                to guest communication &ndash; so you can focus on delivering
                exceptional experiences.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <CTAButton size="lg">
                  Book a Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </CTAButton>
                <CTAButton href="/features" variant="outline" size="lg">
                  Explore Features
                </CTAButton>
              </div>
              <p className="mt-6 text-sm text-gray-500">
                Trusted by hotels and attractions in the UK, Ireland &amp; the USA
              </p>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
                  alt="Luxury hotel lobby with warm lighting and welcoming atmosphere"
                  width={800}
                  height={533}
                  className="w-full h-auto object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-brand-teal" aria-label="Key metrics">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {trustStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-teal-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Paragraph */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-600 leading-relaxed">
              Guest Serv is the only platform you need to run and grow your
              hospitality business. By combining{" "}
              <strong className="text-brand-charcoal">
                Finance management, Operations tools, and CRM capabilities
              </strong>
              , Guest Serv replaces siloed systems with one integrated hub
              &ndash; helping you streamline workflows and deliver better guest
              service.
            </p>
          </div>
        </div>
      </section>

      {/* Core Modules */}
      <section className="py-16 sm:py-20 bg-gray-50" aria-labelledby="modules-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Three Core Modules. One Powerful Platform."
            subtitle="Everything your hospitality business needs, working seamlessly together."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {coreModules.map((module) => (
              <div
                key={module.title}
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 bg-brand-teal/10 rounded-lg flex items-center justify-center">
                  <module.icon className="h-6 w-6 text-brand-teal" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-brand-charcoal">
                  {module.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-brand-teal">
                  {module.tagline}
                </p>
                <p className="mt-3 text-gray-600">{module.description}</p>
                <Link
                  href="/features"
                  className="mt-4 inline-flex items-center text-sm font-medium text-brand-teal hover:text-teal-800 transition-colors"
                >
                  Learn more
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Visual / Why Guest Serv */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80"
                alt="Hotel manager reviewing operations dashboard on laptop"
                width={800}
                height={533}
                className="w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-brand-charcoal sm:text-4xl">
                Replace Dozens of Tools with One Unified System
              </h2>
              <p className="mt-4 text-gray-600 text-lg">
                Everything from bookings to purchases flows into a single,
                real-time system for complete visibility of your business. No
                more juggling spreadsheets and disconnected software.
              </p>
              <div className="mt-8 space-y-6">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 bg-brand-teal/10 rounded-lg flex items-center justify-center">
                      <benefit.icon className="h-5 w-5 text-brand-teal" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-brand-charcoal">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-gray-600 text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 sm:py-20 bg-brand-beige/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote>
              <p className="text-xl font-serif italic text-brand-charcoal sm:text-2xl leading-relaxed">
                &ldquo;Guest Serv helped us unify our hotel&apos;s operations
                and guest communications. Our team works smarter, and our guest
                satisfaction scores are up!&rdquo;
              </p>
              <footer className="mt-6">
                <p className="font-semibold text-brand-charcoal">
                  John Doe
                </p>
                <p className="text-sm text-gray-600">Hotel Manager</p>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-teal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Transform Your Hospitality Business?
          </h2>
          <p className="mt-4 text-lg text-teal-100 max-w-2xl mx-auto">
            See how Guest Serv&apos;s Finance, Operations &amp; CRM modules work
            together. Book a personalised demo today.
          </p>
          <div className="mt-8">
            <CTAButton href="/contact" variant="secondary" size="lg">
              Book a Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
