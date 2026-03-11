import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Book a Demo",
  description:
    "Schedule a free, personalised 30-minute demo of Guest Serv — the all-in-one hospitality management platform. No obligation.",
  openGraph: {
    title: "Book a Demo | Guest Serv",
    description:
      "See how Guest Serv can transform your hospitality business. Schedule a personalised demo with our experts.",
  },
};

export default function ContactPage() {
  return (
    <section className="bg-gray-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <SectionHeading
          title="Book Your Guest Serv Demo"
          subtitle="See how Guest Serv can transform your hospitality business. Schedule a personalised 30-minute demo with our experts – no obligation."
          centered
          className="mb-14"
        />

        {/* Form + sidebar (client component) */}
        <ContactForm />
      </div>
    </section>
  );
}
