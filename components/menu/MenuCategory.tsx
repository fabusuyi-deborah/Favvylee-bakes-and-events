import Image from "next/image";
import { createWhatsAppLink, PHONE_NUMBER } from "../data/whatsapp";

type MenuItem = {
  name: string;
  note?: string;
  image?: string;
};

type MenuCategoryProps = {
  id: string;
  title: string;
  description?: string;
  items: MenuItem[];
};

export default function MenuCategory({
  id,
  title,
  description,
  items,
}: MenuCategoryProps) {
  return (
    <section
      id={id}
      className="scroll-mt-32 py-10 px-6 md:px-12"
    >
      <div className="max-w-5xl mx-auto font-space-grotesk">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#4A1C1C] mb-2">
            {title}
          </h2>

          {description && (
            <p className="text-[#4A1C1C]/75 max-w-2xl font-inter">
              {description}
            </p>
          )}
        </div>

        {/* Items */}
        <ul className="grid gap-x-10 md:grid-cols-2">
          {items.map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-4 py-4 border-b border-primary/15"
            >
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="w-20 h-20 shrink-0 rounded-full object-cover"
                />
              )}

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-secondary">{item.name}</p>
                {item.note && (
                  <p className="text-sm text-secondary/70 font-inter">
                    {item.note}
                  </p>
                )}
              </div>

              <a
                href={createWhatsAppLink(
                  PHONE_NUMBER,
                  `Hello Favvylee Bakes & Events! I'd like to order: ${item.name}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Order ${item.name} on WhatsApp`}
                className="shrink-0 rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition"
              >
                Order
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
