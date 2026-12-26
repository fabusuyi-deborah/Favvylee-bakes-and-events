import { galleryData } from "../data/FullGalleryData";

export default function GalleryHero() {
  return (
    <section className="px-6 md:px-12 pt-28 pb-8 font-space-grotesk">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-3">
          Our Creations
        </h1>
        <p className="max-w-xl text-secondary/80 font-inter mb-6">
          Cakes, snacks, bread, desserts and event food from our kitchen.
        </p>
        <nav aria-label="Gallery categories" className="flex flex-wrap gap-2">
          {galleryData.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-secondary hover:bg-primary/10 transition"
            >
              {category.title}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
