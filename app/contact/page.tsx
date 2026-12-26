import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { orderGuideItems, socialLinks } from "@/components/data/ContactUsData";
import { createWhatsAppLink, PHONE_NUMBER } from "@/components/data/whatsapp";

const details = [
  { icon: Phone, label: "Call", value: `+${PHONE_NUMBER}`, href: `tel:+${PHONE_NUMBER}` },
  {
    icon: Mail,
    label: "Email",
    value: "favvyleebakesandevents@gmail.com",
    href: "mailto:favvyleebakesandevents@gmail.com",
  },
  { icon: MapPin, label: "Location", value: "Anambra, Nigeria. We deliver across Anambra." },
  { icon: Clock, label: "Hours", value: "Monday to Saturday, 9:00 AM to 10:00 PM" },
];

export default function ContactPage() {
  const whatsappLink = createWhatsAppLink(
    PHONE_NUMBER,
    "Hello Favvylee Bakes & Events! I'm interested in ordering: "
  );

  return (
    <section className="px-6 md:px-12 pt-28 md:pt-32 pb-20 font-space-grotesk">
      <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-2">
        {/* Order panel */}
        <div className="rounded-3xl bg-secondary text-white p-8 md:p-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Let’s talk about your order</h1>
          <p className="font-inter mb-6">Send us a message with:</p>
          <ul className="font-inter divide-y divide-white/20 mb-8">
            {orderGuideItems.map((item) => (
              <li key={item.label} className="py-3">
                <strong>{item.label}</strong> {item.detail}
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-secondary hover:bg-light transition"
          >
            <MessageCircle size={20} />
            Chat on WhatsApp
          </a>
          <p className="text-sm text-white/70 mt-3 text-center">
            We usually reply within 24 hours.
          </p>
        </div>

        {/* Other ways to reach her */}
        <div className="flex flex-col justify-center">
          <ul className="divide-y divide-primary/15">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4 py-5">
                <Icon className="w-6 h-6 shrink-0 text-primary" />
                <div className="min-w-0">
                  <h2 className="font-bold text-secondary">{label}</h2>
                  {href ? (
                    <a href={href} className="font-inter text-secondary/80 underline break-all">
                      {value}
                    </a>
                  ) : (
                    <p className="font-inter text-secondary/80">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 mt-6">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white hover:opacity-90 transition"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
