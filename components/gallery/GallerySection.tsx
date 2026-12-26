import Image from 'next/image';

type Props = {
  id: string;
  title: string;
  images: string[];
};

export default function GallerySection({ id, title, images }: Props) {
  return (
    <section id={id} className="scroll-mt-32 py-10 px-6 md:px-12 font-space-grotesk">
      <div className="max-w-5xl mx-auto">
        {/* Section title */}
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-secondary mb-6">
          {title}
        </h2>

        {/* Image grid */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {images.map((src, index) => (
            <div
              key={index}
              className="aspect-square overflow-hidden rounded-xl bg-white hover:shadow-lg transition-shadow"
            >
              <Image
                src={src}
                alt={title}
                width={600}
                height={600}
                className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
