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
      'Staircases, mantels, built-ins and trim, built by hand to suit the house.',
    photo: photos.balconyBrackets,
  },
  {
    title: 'Home & cottage renovations',
    description:
      'Kitchens, bathrooms and full interiors that keep the character of the place, with trusted local trades when a job needs them.',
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
    <section id="services" className="bg-paper py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Services"
          intro="From additions and custom carpentry to smaller jobs around the house."
        />

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:mt-12 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
          {services.map((s) => (
            <article key={s.title} className="flex items-start gap-4 sm:block">
              <Image
                src={s.photo.src}
                alt={s.photo.alt}
                width={s.photo.width}
                height={s.photo.height}
                sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 112px"
                className={`aspect-square w-24 shrink-0 rounded-[3px] object-cover sm:aspect-[4/3] sm:w-full ${s.position ?? ''}`}
              />
              <div>
                <h3 className="text-xl font-bold leading-tight text-ink sm:mt-5 sm:text-2xl">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-muted sm:mt-2 sm:text-lg">{s.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
