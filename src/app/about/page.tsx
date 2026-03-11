import Image from "next/image";
import { CTAButton } from "@/components/CTAButton";
import { SectionHeading } from "@/components/SectionHeading";
import {
  Heart,
  Lightbulb,
  Handshake,
  Shield,
  Lock,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Guest Serv",
  description:
    "Learn about Guest Serv's mission to empower hospitality businesses with smart, integrated technology. Meet our team and discover our values.",
};

const teamMembers = [
  {
    name: "Jane Smith",
    role: "Co-founder & CEO",
    bio: "A 15-year hotel industry veteran, Jane saw first-hand how disconnected tools held hospitality teams back. She co-founded Guest Serv to give every property the software it deserves.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "John Doe",
    role: "Co-founder & CTO",
    bio: "With over 10 years building enterprise SaaS platforms, John architects Guest Serv to be fast, reliable, and endlessly scalable for properties of every size.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Sarah Johnson",
    role: "Head of Customer Success",
    bio: "Sarah ensures every Guest Serv customer gets the onboarding, training, and ongoing support they need to get the most out of the platform.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  },
];

const values = [
  {
    icon: Heart,
    title: "Hospitality First",
    description:
      "We build for the people who welcome guests every day. Every feature starts with the question: does this make the guest experience better?",
  },
  {
    icon: Lightbulb,
    title: "Innovation with Simplicity",
    description:
      "Powerful technology should feel effortless. We obsess over intuitive design so your team can focus on guests, not software.",
  },
  {
    icon: Handshake,
    title: "Partner in Your Success",
    description:
      "We measure our success by yours. From onboarding to ongoing support, we are invested in helping your business thrive.",
  },
];

const securityFeatures = [
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description:
      "Our infrastructure is built on industry-leading cloud providers with SOC 2 practices, ensuring your data is always protected.",
  },
  {
    icon: Lock,
    title: "GDPR Compliance",
    description:
      "Full compliance with GDPR and international data privacy regulations, with built-in tools for data subject requests.",
  },
  {
    icon: Shield,
    title: "End-to-End Encryption",
    description:
      "All data is encrypted in transit and at rest. Your guests' personal information and your financial records stay secure.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero / Our Story */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-teal-50/30 to-brand-beige/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-gold">
                Our Story
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-charcoal sm:text-5xl lg:text-6xl">
                Built by Hoteliers,{" "}
                <span className="text-brand-teal">for Hoteliers</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 sm:text-xl max-w-xl leading-relaxed">
                Guest Serv was born from a simple idea: hospitality businesses
                deserve better software. Our founders spent years watching hotels,
                resorts, and attractions juggle spreadsheets, disconnected booking
                tools, and clunky legacy systems &ndash; and knew there had to be a
                better way.
              </p>
              <p className="mt-4 text-lg text-gray-600 max-w-xl leading-relaxed">
                Originally founded as <strong className="text-brand-charcoal">TravelOS</strong>,
                we rebranded to Guest Serv to reflect our singular focus: putting
                the guest at the centre of everything we build.
              </p>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Team collaborating around a table in a modern office"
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

      {/* Mission Statement */}
      <section className="bg-brand-teal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <blockquote className="max-w-4xl mx-auto text-center">
            <p className="text-xl font-serif italic text-white sm:text-2xl lg:text-3xl leading-relaxed">
              &ldquo;Our mission is to empower hospitality businesses to deliver
              exceptional guest experiences through smart, integrated
              technology.&rdquo;
            </p>
          </blockquote>
        </div>
      </section>

      {/* Company Highlights */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-brand-teal sm:text-4xl">
                20+
              </div>
              <div className="mt-2 text-sm text-gray-600">
                Years Combined Experience
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-teal sm:text-4xl">
                3
              </div>
              <div className="mt-2 text-sm text-gray-600">Global Offices</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-teal sm:text-4xl">
                99.9%
              </div>
              <div className="mt-2 text-sm text-gray-600">Uptime SLA</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-brand-teal sm:text-4xl">
                24/7
              </div>
              <div className="mt-2 text-sm text-gray-600">Customer Support</div>
            </div>
          </div>
          <p className="mt-10 text-center text-gray-600 max-w-2xl mx-auto">
            Founded in <strong className="text-brand-charcoal">Dublin</strong>,
            with team members in{" "}
            <strong className="text-brand-charcoal">London</strong> and{" "}
            <strong className="text-brand-charcoal">New York</strong>, we combine
            20+ years of hotel management know-how with deep software development
            expertise to build a platform that truly understands hospitality.
          </p>
        </div>
      </section>

      {/* Meet the Team */}
      <section
        className="py-16 sm:py-20 bg-brand-beige/20"
        aria-labelledby="team-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Meet the Team"
            subtitle="The people behind Guest Serv bring decades of hospitality and technology experience to your business."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="relative h-72 w-full">
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brand-charcoal">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-brand-teal">
                    {member.role}
                  </p>
                  <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 sm:py-20 bg-white" aria-labelledby="values-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Values"
            subtitle="The principles that guide every decision we make."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="text-center bg-gray-50 rounded-xl p-8 border border-gray-100"
              >
                <div className="mx-auto w-14 h-14 bg-brand-teal/10 rounded-full flex items-center justify-center">
                  <value.icon className="h-7 w-7 text-brand-teal" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-brand-charcoal">
                  {value.title}
                </h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section
        className="py-16 sm:py-20 bg-brand-beige/20"
        aria-labelledby="security-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Trust & Credibility"
            subtitle="Your data security and privacy are non-negotiable. Here is how we protect you."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {securityFeatures.map((feature) => (
              <div key={feature.title} className="flex gap-4">
                <div className="shrink-0 w-12 h-12 bg-brand-teal/10 rounded-lg flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-brand-teal" />
                </div>
                <div>
                  <h3 className="font-semibold text-brand-charcoal">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-teal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Join Us on the Journey
          </h2>
          <p className="mt-4 text-lg text-teal-100 max-w-2xl mx-auto">
            We&apos;re building the future of hospitality technology &ndash; and
            we&apos;d love for you to be part of it. See Guest Serv in action.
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
