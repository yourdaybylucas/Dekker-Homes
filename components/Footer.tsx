import Image from 'next/image';
import { photos } from '@/lib/photos';
import { navLinks, site } from '@/lib/site';

const photo = photos.nathanFooter;

// The footer's background is the sky in the photo: both are `lake`, the same colour the hero opens on,
// so Nathan and the roof come up out of the bottom corner with no visible photo edge.
export default function Footer() {
  return (
    <footer>
      <div className="relative overflow-hidden bg-lake text-muted">
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 sm:px-6 md:pt-20 lg:px-8 lg:pb-20">
          <div className="lg:max-w-sm">
            <a href="#home" className="inline-block" aria-label={`${site.name}, back to top`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/svg/dekker-primary-color.svg"
                alt={site.name}
                width={300}
                height={170}
                className="h-20 w-auto md:h-28"
              />
            </a>
            <p className="mt-5 max-w-sm leading-relaxed md:mt-6">
              Carpentry and renovations in Wiarton, Owen Sound, Sauble Beach and across Grey and Bruce Counties.
            </p>

            <div className="mt-8 grid max-w-sm grid-cols-2 gap-x-6 md:mt-10">
              <div>
                <h4 className="font-display text-lg font-semibold text-ink">Navigation</h4>
                <ul className="mt-3 space-y-2">
                  {[{ name: 'Home', href: '#home' }, ...navLinks].map((l) => (
                    <li key={l.name}>
                      <a href={l.href} className="transition-colors hover:text-dekker-600">
                        {l.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-lg font-semibold text-ink">Service area</h4>
                <ul className="mt-3 space-y-2">
                  {site.serviceAreas.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Phones and tablets: below the text. Desktop: standing in the bottom-right corner. */}
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="mt-4 aspect-[3/2] w-full object-cover object-left lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:h-full lg:w-[60%] lg:object-contain lg:object-right-bottom"
        />
      </div>

      <div className="bg-dekker-950 text-muted-dark">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 py-6 text-sm sm:px-6 md:flex-row md:gap-4 lg:px-8">
          <p>&copy; {new Date().getFullYear()} Dekker Homes and Renovations Inc. All rights reserved.</p>
          <p>
            Fully licensed &amp; insured
            {/* The hero map is built from OpenStreetMap data; its licence (ODbL) asks for this credit somewhere on the site. */}
            <span className="block text-xs text-muted-dark/60 md:mt-1">
              Map data ©{' '}
              <a href="https://www.openstreetmap.org/copyright" className="underline hover:text-white">
                OpenStreetMap contributors
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
