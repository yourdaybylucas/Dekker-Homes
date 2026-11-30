import { Phone } from 'lucide-react';
import { site } from '@/lib/site';
import PeninsulaMap from '@/components/PeninsulaMap';

// The hero background is Lake Huron: the map's water is transparent, so the peninsula
// sits directly on the section and runs off its right and bottom edges.
export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-lake">
      {/* Desktop: map pinned bottom-right, full height */}
      <PeninsulaMap
        preserveAspectRatio="xMaxYMax meet"
        className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
      />
      {/* Soften the open water behind the text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-lake via-lake/80 to-transparent lg:block"
      />

      <div className="relative mx-auto flex max-w-7xl items-center px-4 pt-8 sm:px-6 sm:pt-14 lg:min-h-[min(860px,calc(100svh-5rem))] lg:px-8 lg:py-20">
        <div className="max-w-xl lg:max-w-md xl:max-w-xl">
          <h1 className="text-[2.1rem] font-bold leading-[1.06] text-ink sm:text-5xl lg:text-[3.4rem] xl:text-6xl">
            Carpentry and renovations in Wiarton, Owen Sound &amp; Sauble Beach
          </h1>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-muted sm:mt-6 sm:text-lg md:text-xl">
            Nathan Dekker is a second-generation carpenter based in Wiarton. From major additions to small jobs, he
            does the work himself and stands behind it.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex">
            <a href={site.phoneHref} className="btn bg-dekker-600 px-3 text-white hover:bg-dekker-800 sm:px-6">
              <Phone size={16} strokeWidth={2.2} />
              <span className="sm:hidden">Call Nathan</span>
              <span className="hidden sm:inline">Call {site.phoneDisplay}</span>
            </a>
            <a href="#contact" className="btn border border-ink/20 bg-white/60 px-3 text-ink hover:border-ink sm:px-6">
              Get a quote
            </a>
          </div>
          <p className="mt-5 flex items-center gap-3 text-[0.95rem] text-muted sm:mt-8 sm:text-base">
            <svg width="34" height="2" aria-hidden="true" className="shrink-0">
              <line x1="0" y1="1" x2="34" y2="1" stroke="#3b5aa5" strokeWidth="2" strokeDasharray="5 5" opacity="0.7" />
            </svg>
            Working within about 40 minutes of Wiarton
          </p>
        </div>
      </div>

      {/* Phones and tablets: just the service area around Wiarton, faded in at the top */}
      <div className="relative lg:hidden">
        <PeninsulaMap
          viewBox="0 395 803 605"
          className="block h-auto w-full sm:h-[440px]"
          preserveAspectRatio="xMidYMax slice"
        />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-lake to-transparent" />
      </div>

      <p className="absolute bottom-2 right-3 text-[11px] text-muted/80">Map data © OpenStreetMap contributors</p>
    </section>
  );
}
