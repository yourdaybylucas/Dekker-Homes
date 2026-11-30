import Image from 'next/image';
import { SectionHeading } from '@/components/ui/Brand';
import { photos } from '@/lib/photos';

const services = [
  {
    title: 'Additions & structural work',
    description:
      'New wings, second storeys and large garages, built to code and tied in cleanly with your existing home. Nathan has handled additions up to $200K.',
    photo: photos.additionExterior,
  },
  {
    title: 'Custom carpentry',
    description:
      'Staircases, fireplace mantels, built-in cabinetry and trim. Detailed finish work, built by hand to suit the house.',
    photo: photos.balconyBrackets,
  },
  {
    title: 'Home & cottage renovations',
    description:
      'Kitchens, bathrooms and full interior renovations that keep the character of the place. Nathan brings in trusted local trades when a job needs them.',
    photo: photos.kitchenBlue,
  },
  {
    title: 'Smaller jobs',
    description:
      "Repairs, updates and one-off projects around the house or cottage. If it's a small job, call anyway.",
    photo: photos.laundryBuiltIn,
    position: 'object-[50%_35%]',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Services"
          intro="From structural additions to custom finish carpentry, along with smaller jobs around the house."
        />

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article key={s.title}>
              <Image
                src={s.photo.src}
                alt={s.photo.alt}
                width={s.photo.width}
                height={s.photo.height}
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                className={`aspect-[4/3] w-full rounded-[3px] object-cover ${s.position ?? ''}`}
              />
              <h3 className="mt-5 text-2xl font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-muted">{s.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
