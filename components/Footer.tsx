import { navLinks, site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-dekker-950 text-muted-dark">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <a href="#home" className="inline-block" aria-label={`${site.name}, back to top`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/svg/dekker-primary-reverse.svg"
                alt={site.name}
                width={300}
                height={170}
                className="h-28 w-auto md:h-32"
              />
            </a>
            <p className="mt-8 max-w-sm leading-relaxed">
              Carpentry and renovations in Wiarton, Owen Sound, Sauble Beach and across Grey and Bruce Counties.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-lg font-semibold text-white">Navigation</h4>
            <ul className="mt-6 space-y-3">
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
            <ul className="mt-6 space-y-3">
              {site.serviceAreas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm md:flex-row">
          <p>&copy; {new Date().getFullYear()} Dekker Homes and Renovations Inc. All rights reserved.</p>
          <p>Fully licensed &amp; insured</p>
        </div>
      </div>
    </footer>
  );
}
