"use client";

import { useState } from "react";
import { CTAButton } from "@/components/CTAButton";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle,
  Send,
} from "lucide-react";

const industries = [
  "Hotel",
  "Golf Course",
  "Attraction / Theme Park",
  "Tour Company",
  "Restaurant / F&B",
  "Other",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    company: "",
    role: "",
    industry: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  /* ------------------------------------------------------------------ */
  /*  Thank-you state                                                    */
  /* ------------------------------------------------------------------ */
  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl bg-white px-8 py-16 text-center shadow-lg">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal/10">
          <CheckCircle className="h-8 w-8 text-brand-teal" />
        </div>
        <h2 className="text-2xl font-bold text-brand-charcoal">
          Thank you, {form.fullName.split(" ")[0]}!
        </h2>
        <p className="mt-4 text-gray-600">
          We&rsquo;ve received your demo request. A member of our team will be
          in touch within one business day to schedule your personalised
          walkthrough.
        </p>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /*  Two-column layout                                                  */
  /* ------------------------------------------------------------------ */
  return (
    <div className="grid gap-12 lg:grid-cols-5">
      {/* ---------- Left column – form (3 / 5) ---------- */}
      <div className="lg:col-span-3">
        <div className="rounded-2xl bg-white p-8 shadow-lg sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-sm font-medium text-brand-charcoal"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={handleChange}
                placeholder="Jane Smith"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-brand-charcoal placeholder:text-gray-400 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30"
              />
            </div>

            {/* Work Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-brand-charcoal"
              >
                Work Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jane@yourcompany.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-brand-charcoal placeholder:text-gray-400 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30"
              />
            </div>

            {/* Company / Property Name */}
            <div>
              <label
                htmlFor="company"
                className="mb-1.5 block text-sm font-medium text-brand-charcoal"
              >
                Company / Property Name{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                id="company"
                name="company"
                type="text"
                required
                value={form.company}
                onChange={handleChange}
                placeholder="Acme Hotels"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-brand-charcoal placeholder:text-gray-400 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30"
              />
            </div>

            {/* Role / Title */}
            <div>
              <label
                htmlFor="role"
                className="mb-1.5 block text-sm font-medium text-brand-charcoal"
              >
                Role / Title
              </label>
              <input
                id="role"
                name="role"
                type="text"
                value={form.role}
                onChange={handleChange}
                placeholder="General Manager"
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-brand-charcoal placeholder:text-gray-400 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30"
              />
            </div>

            {/* Industry */}
            <div>
              <label
                htmlFor="industry"
                className="mb-1.5 block text-sm font-medium text-brand-charcoal"
              >
                Industry <span className="text-red-500">*</span>
              </label>
              <select
                id="industry"
                name="industry"
                required
                value={form.industry}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-brand-charcoal focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30"
              >
                <option value="" disabled>
                  Select your industry
                </option>
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium text-brand-charcoal"
              >
                Message{" "}
                <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us a bit about your needs or any questions you have..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-brand-charcoal placeholder:text-gray-400 focus:border-brand-teal focus:outline-none focus:ring-2 focus:ring-brand-teal/30 resize-y"
              />
            </div>

            {/* Submit */}
            <CTAButton type="submit" size="lg" className="w-full gap-2">
              <Send className="h-5 w-5" />
              Book Demo
            </CTAButton>

            <p className="text-xs text-gray-500 text-center">
              We respect your privacy. Your information will be used solely to
              schedule your demo.
            </p>
          </form>
        </div>
      </div>

      {/* ---------- Right column – benefits + contact (2 / 5) ---------- */}
      <div className="lg:col-span-2 space-y-8">
        {/* Benefits card */}
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <h3 className="text-lg font-semibold text-brand-charcoal">
            With a Guest Serv demo, you will:
          </h3>
          <ul className="mt-5 space-y-4">
            {[
              "See the platform in action with a live, personalised walkthrough tailored to your property.",
              "Discover how to streamline operations, boost guest satisfaction, and increase revenue.",
              "Get expert answers to your questions — no pressure, no obligation.",
            ].map((text, i) => (
              <li key={i} className="flex gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                <span className="text-sm text-gray-600">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info card */}
        <div className="rounded-2xl bg-white p-8 shadow-lg space-y-5">
          <h3 className="text-lg font-semibold text-brand-charcoal">
            Get in touch
          </h3>

          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
            <div>
              <p className="text-sm font-medium text-brand-charcoal">Email</p>
              <a
                href="mailto:hello@guestserv.com"
                className="text-sm text-brand-teal hover:underline"
              >
                hello@guestserv.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
            <div>
              <p className="text-sm font-medium text-brand-charcoal">Phone</p>
              <a
                href="tel:+442012345678"
                className="text-sm text-brand-teal hover:underline"
              >
                +44 (0) 20 1234 5678
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
            <div>
              <p className="text-sm font-medium text-brand-charcoal">
                Offices
              </p>
              <p className="text-sm text-gray-600">
                Dublin &middot; London &middot; New York
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
            <div>
              <p className="text-sm font-medium text-brand-charcoal">
                Response time
              </p>
              <p className="text-sm text-gray-600">
                Our team will reach out within one business day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
