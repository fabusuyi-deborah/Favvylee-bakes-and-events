import Image from "next/image";
import Link from "next/link";
import { services } from "../data/ServicesData";

export default function ServiceCategories() {
  return (
    <section className="py-20 px-4 font-space-grotesk">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-heading text-secondary mb-4">
            Our Services
          </h2>
          <p className="max-w-xl mx-auto text-secondary/80 font-inter ">
            Everything you need for delicious moments and unforgettable events.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link key={service.title} href={service.href} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-4">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-semibold text-secondary group-hover:underline">
                {service.title}
              </h3>
              <p className="text-secondary/80 font-inter">{service.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
