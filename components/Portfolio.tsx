import Image from 'next/image';
import { SectionHeading } from '@/components/ui/Brand';
import { photos, type Photo } from '@/lib/photos';

const gallery: { photo: Photo; caption: string }[] = [
  { photo: photos.customHomeDriveway, caption: 'Custom home' },
  { photo: photos.sunroom, caption: 'Sunroom' },
  { photo: photos.glassShowerBathroom, caption: 'Bathroom' },
  { photo: photos.coveredEntrance, caption: 'Covered entrance' },
  { photo: photos.hardwoodStaircase, caption: 'Hardwood staircase' },
  { photo: photos.cedarHallway, caption: 'Cedar ceiling and trim' },
];

const beforeAfter = [
  { photo: photos.balconyBefore, caption: 'Before' },
  { photo: photos.balconyAfter, caption: 'After' },
];

function Tile({ photo, caption, sizes }: { photo: Photo; caption: string; sizes: string }) {
  return (
    <figure>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        className="aspect-square w-full rounded-[3px] object-cover"
      />
      <figcaption className="mt-2 text-muted">{caption}</figcaption>
    </figure>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Recent work" intro="A few recent projects from around Grey and Bruce Counties." />

        <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-4">
          {gallery.map((g) => (
            <Tile key={g.photo.src} {...g} sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 50vw" />
          ))}
        </div>

        <div className="mt-16 border-t border-ink/10 pt-10">
          <h3 className="text-2xl font-bold text-ink">Balcony rebuild</h3>
          <p className="mt-2 max-w-2xl text-lg leading-relaxed text-muted">
            The old balcony came off and a new one went up in its place, on heavy timber brackets.
          </p>
          <div className="mt-6 grid max-w-4xl grid-cols-2 gap-x-3 md:gap-x-4">
            {beforeAfter.map((g) => (
              <figure key={g.photo.src}>
                <Image
                  src={g.photo.src}
                  alt={g.photo.alt}
                  width={g.photo.width}
                  height={g.photo.height}
                  sizes="(min-width: 1024px) 440px, 50vw"
                  className="aspect-[4/3] w-full rounded-[3px] object-cover"
                />
                <figcaption className="mt-2 text-muted">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
