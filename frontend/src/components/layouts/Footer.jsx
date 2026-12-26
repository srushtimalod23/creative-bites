import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/hooks/useSiteContent";
import { subscribeNewsletter } from "@/lib/api";

const defaultFooterLinks = {
  Explore: ["Home", "Menu", "Offers", "About"],
  Company: ["About us", "Careers", "Contact", "Privacy"],
  Support: ["Help center", "FAQs", "Delivery", "Terms"],
};

export default function Footer() {
  const siteContent = useSiteContent();
  const footerData = siteContent?.footer;

  const newsletter = {
    title: footerData?.newsletter?.title || "Stay in the loop",
    description:
      footerData?.newsletter?.description ||
      "Get updates about new dishes, special offers, and delicious deals.",
    placeholder: footerData?.newsletter?.placeholder || "Enter your email",
    buttonText: footerData?.newsletter?.buttonText || "Subscribe",
  };
  const brand = {
    initial: footerData?.brand?.initial || "C",
    namePrefix: footerData?.brand?.namePrefix || "Crave",
    nameAccent: footerData?.brand?.nameAccent || "Bite",
    tagline: footerData?.brand?.tagline || "Fresh. Fast. Delicious.",
    description:
      footerData?.brand?.description ||
      "Delicious food, fresh ingredients, and a simple ordering experience. Your next favorite meal is just a craving away.",
  };
  const contact = {
    location: footerData?.contact?.location || "Serving delicious food near you",
    phone: footerData?.contact?.phone || "+91 98765 43210",
    email: footerData?.contact?.email || "hello@cravebite.com",
  };
  const linkColumns = footerData?.linkColumns?.length
    ? footerData.linkColumns
    : Object.entries(defaultFooterLinks).map(([title, links]) => ({
        title,
        links,
      }));
  const copyrightText =
    footerData?.copyrightText || "© 2026 CraveBite. All rights reserved.";
  const legalLinks = footerData?.legalLinks?.length
    ? footerData.legalLinks
    : ["Privacy Policy", "Terms of Service"];

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState({
    type: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (event) => {
    event.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed) {
      setNewsletterStatus({
        type: "error",
        message: "Please enter your email address.",
      });
      return;
    }

    setSubmitting(true);
    setNewsletterStatus({ type: "", message: "" });
    try {
      const res = await subscribeNewsletter(trimmed);
      setNewsletterStatus({
        type: "success",
        message: res?.message || "Subscribed successfully!",
      });
      if (!res?.alreadySubscribed) {
        setNewsletterEmail("");
      }
    } catch (err) {
      setNewsletterStatus({
        type: "error",
        message: err?.message || "Could not subscribe right now.",
      });
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <footer className="w-full overflow-hidden border-t border-stone-200 bg-stone-100 text-slate-900">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10 lg:py-14">
        {/* Newsletter */}
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 md:p-7 lg:p-8">
          <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            {/* Newsletter Content */}
            <div className="flex min-w-0 items-start gap-3 sm:gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 sm:h-11 sm:w-11 sm:rounded-2xl">
                <Utensils size={18} className="size-4.5 sm:size-5" />
              </div>

              <div className="min-w-0">
                <h3 className="text-base font-black text-slate-900 sm:text-lg md:text-xl">
                  {newsletter.title}
                </h3>

                <p className="mt-1 max-w-md text-[11px] leading-5 text-slate-500 sm:text-sm sm:leading-6">
                  {newsletter.description}
                </p>
              </div>
            </div>

            {/* Newsletter Input */}
            <div className="w-full max-w-md">
              <form
                onSubmit={handleSubscribe}
                className="flex w-full min-w-0 items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 p-1.5 sm:gap-2 sm:rounded-2xl"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2 px-2 sm:px-3">
                  <Mail size={15} className="size-3.75 shrink-0 text-slate-400 sm:size-4" />

                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={newsletter.placeholder}
                    className="w-full min-w-0 bg-transparent text-[11px] text-slate-900 outline-none placeholder:text-slate-400 sm:text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="flex h-auto shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-orange-500 px-3 py-2.5 text-[9px] font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600 disabled:opacity-60 sm:gap-2 sm:px-4 sm:text-xs"
                >
                  <span>{submitting ? "Saving..." : newsletter.buttonText}</span>
                  <ArrowUpRight size={12} className="size-3 sm:size-3.5" />
                </Button>
              </form>
              {newsletterStatus.message && (
                <p
                  className={`mt-1.5 px-1 text-[11px] font-semibold ${
                    newsletterStatus.type === "error"
                      ? "text-rose-600"
                      : "text-emerald-600"
                  }`}
                >
                  {newsletterStatus.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="mt-6 grid gap-7 sm:mt-8 sm:gap-8 md:gap-10 lg:mt-10 lg:grid-cols-[1.15fr_2fr] lg:gap-12 xl:grid-cols-[1.2fr_2fr]">
          {/* Brand / Contact */}
          <div className="min-w-0">
            <a href="#home" className="inline-flex cursor-pointer items-center gap-2.5 sm:gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-base font-black text-white shadow-lg shadow-orange-500/20 sm:h-11 sm:w-11 sm:text-lg">
                {brand.initial}
              </div>

              <div className="min-w-0">
                <p className="text-lg font-black tracking-tight text-slate-900 sm:text-xl">
                  {brand.namePrefix}
                  <span className="text-orange-500">{brand.nameAccent}</span>
                </p>

                <p className="text-[7px] font-semibold uppercase tracking-[0.15em] text-slate-400 sm:text-[9px] sm:tracking-[0.18em]">
                  {brand.tagline}
                </p>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-[11px] leading-5.5 text-slate-500 sm:mt-6 sm:text-sm sm:leading-7">
              {brand.description}
            </p>

            {/* Contact Information */}
            <div className="mt-5 space-y-2.5 sm:mt-7 sm:space-y-3">
              <div className="flex items-start gap-2.5 text-[11px] leading-5 text-slate-500 sm:gap-3 sm:text-sm">
                <MapPin size={15} className="mt-0.5 size-3.75 shrink-0 text-orange-500 sm:size-4" />
                <span>{contact.location}</span>
              </div>

              <div className="flex items-center gap-2.5 text-[11px] text-slate-500 sm:gap-3 sm:text-sm">
                <Phone size={15} className="size-3.75 shrink-0 text-orange-500 sm:size-4" />
                <span>{contact.phone}</span>
              </div>

              <div className="flex min-w-0 items-center gap-2.5 text-[11px] text-slate-500 sm:gap-3 sm:text-sm">
                <Mail size={15} className="size-3.75 shrink-0 text-orange-500 sm:size-4" />
                <span className="min-w-0 break-all">{contact.email}</span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="mt-5 flex items-center gap-2 sm:mt-7">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Social media"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-stone-200 bg-white p-0 text-slate-400 shadow-sm transition hover:border-orange-200 hover:bg-orange-500 hover:text-white sm:h-10 sm:w-10"
              >
                <Send size={15} className="size-3.75 sm:size-4.25" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Contact us"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-stone-200 bg-white p-0 text-slate-400 shadow-sm transition hover:border-orange-200 hover:bg-orange-500 hover:text-white sm:h-10 sm:w-10"
              >
                <Mail size={15} className="size-3.75 sm:size-4.25" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Restaurant"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-stone-200 bg-white p-0 text-slate-400 shadow-sm transition hover:border-orange-200 hover:bg-orange-500 hover:text-orange-500 sm:h-10 sm:w-10 hover:text-white"
              >
                <Utensils size={15} className="size-3.75 sm:size-4.25" />
              </Button>
            </div>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-10 md:gap-x-10 lg:gap-x-12">
            {linkColumns.map(({ title, links }) => (
              <div key={title} className="min-w-0">
                <h3 className="text-[11px] font-black text-slate-900 sm:text-sm">
                  {title}
                </h3>

                <ul className="mt-3 space-y-2.5 sm:mt-5 sm:space-y-3">
                  {(links || []).map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="group inline-flex max-w-full cursor-pointer items-center gap-1 text-[11px] text-slate-500 transition hover:text-orange-500 sm:text-sm"
                      >
                        <span className="truncate">{link}</span>
                        <ArrowUpRight size={11} className="size-2.75 shrink-0 opacity-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-8 flex flex-col gap-3 border-t border-stone-200 pt-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:pt-7">
          <p className="text-[9px] text-slate-400 sm:text-xs">
            {copyrightText}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] text-slate-400 sm:gap-x-5 sm:text-xs">
            {legalLinks.map((label) => (
              <a
                key={label}
                href="#"
                className="cursor-pointer transition hover:text-orange-500"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
