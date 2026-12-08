import Image from 'next/image';
import { SectionHeading } from '@/components/ui/Brand';
import { photos, type Photo } from '@/lib/photos';

type Shot = { photo: Photo; caption: string };

// Eight tiles: two rows of four on desktop, four rows of two on phones and tablets.
const gallery: Shot[] = [
  { photo: photos.customHomeDriveway, caption: 'Custom home' },
  { photo: photos.heritageHousePortico, caption: 'Front portico' },
  { photo: photos.sunroom, caption: 'Sunroom' },
  { photo: photos.glassShowerBathroom, caption: 'Bathroom' },
  { photo: photos.coveredEntrance, caption: 'Covered entrance' },
  { photo: photos.hardwoodStaircase, caption: 'Hardwood staircase' },
  { photo: photos.brickHouseBayWindow, caption: 'Bay window and steps' },
  { photo: photos.cedarHallway, caption: 'Cedar ceiling and trim' },
];

// Projects told in a few photos.
const projects: { title: string; text: string; shots: Shot[] }[] = [
  {
    title: 'Addition',
    text: 'From clearing the ground to the finished addition, tied in with the house beside it.',
    shots: [
      { photo: photos.additionSiteWork, caption: 'Site work' },
      { photo: photos.additionFraming, caption: 'Framing' },
      { photo: photos.additionExterior, caption: 'Finished' },
    ],
  },
  {
    title: 'Balcony rebuild',
    text: 'The old balcony came off and a new one went up in its place, on heavy timber brackets.',
    shots: [
      { photo: photos.balconyBefore, caption: 'Before' },
      { photo: photos.balconyAfter, caption: 'After' },
    ],
  },
];

function Tile({ photo, caption, sizes, className }: Shot & { sizes: string; className: string }) {
  return (
    <figure>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        className={`w-full rounded-[3px] object-cover ${className}`}
      />
      <figcaption className="mt-1.5 text-sm text-muted sm:mt-2 sm:text-base">{caption}</figcaption>
    </figure>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-white py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Recent work" intro="A few recent projects from around Grey and Bruce Counties." />

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-4 sm:mt-12 sm:gap-y-6 md:gap-x-4 lg:grid-cols-4">
          {gallery.map((g) => (
            <Tile key={g.photo.src} {...g} className="aspect-square" sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw" />
          ))}
        </div>

        {projects.map((p) => (
          <div key={p.title} className="mt-10 border-t border-ink/10 pt-8 sm:mt-16 sm:pt-10">
            <h3 className="text-xl font-bold text-ink sm:text-2xl">{p.title}</h3>
            <p className="mt-1 max-w-2xl leading-relaxed text-muted sm:mt-2 sm:text-lg">{p.text}</p>
            <div
              className={`mt-4 grid gap-x-3 sm:mt-6 md:gap-x-4 ${
                p.shots.length === 3 ? 'grid-cols-3' : 'max-w-4xl grid-cols-2'
              }`}
            >
              {p.shots.map((s) => (
                <Tile
                  key={s.photo.src}
                  {...s}
                  className={p.shots.length === 3 ? 'aspect-square sm:aspect-[4/3]' : 'aspect-[4/3]'}
                  sizes={p.shots.length === 3 ? '(min-width: 1280px) 400px, 33vw' : '(min-width: 1024px) 440px, 50vw'}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
