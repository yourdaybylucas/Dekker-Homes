import { navLinks, site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-dekker-950 text-muted-dark">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-12">
          <div className="col-span-2 md:col-span-6">
            <a href="#home" className="inline-block" aria-label={`${site.name}, back to top`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/svg/dekker-primary-reverse.svg"
                alt={site.name}
                width={300}
                height={170}
                className="h-20 w-auto md:h-32"
              />
            </a>
            <p className="mt-5 max-w-sm leading-relaxed md:mt-8">
              Carpentry and renovations in Wiarton, Owen Sound, Sauble Beach and across Grey and Bruce Counties.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-lg font-semibold text-white">Navigation</h4>
            <ul className="mt-3 space-y-2 md:mt-6 md:space-y-3">
              {[{ name: 'Home', href: '#home' }, ...navLinks].map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="transition-colors hover:text-white">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-lg font-semibold text-white">Service area</h4>
            <ul className="mt-3 space-y-2 md:mt-6 md:space-y-3">
              {site.serviceAreas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-sm md:mt-16 md:flex-row md:gap-4 md:pt-8">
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
