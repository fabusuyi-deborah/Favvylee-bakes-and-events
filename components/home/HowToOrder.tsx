import { orderGuideItems } from "../data/ContactUsData";

export default function HowToOrder() {
  return (
    <section className="py-20 px-4 bg-secondary text-white font-space-grotesk">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-4">How to order</h2>
        <p className="mb-8 font-inter">
          Send us a WhatsApp message with these details. We usually reply within
          24 hours.
        </p>
        <ul className="divide-y divide-white/20 font-inter">
          {orderGuideItems.map((item) => (
            <li key={item.label} className="py-4">
              <strong>{item.label}</strong> {item.detail}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
