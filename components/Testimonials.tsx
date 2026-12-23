import { SectionHeading } from '@/components/ui/Brand';

type Testimonial = { text: string; author: string; location: string; source?: string };

// Real client reviews only. To add one, copy an entry and fill it in; the layout
// switches from a single large quote to a grid once there's more than one.
const testimonials: Testimonial[] = [
  {
    // Rose-Mary's post in the "Wiarton Area Tell and Sell" Facebook group (screenshot on origin/main,
    // PHOTO-2026-03-15-11-35-44.JPG). Quoted as posted, trimmed with an ellipsis only.
    text: "There's nothing he can't do. His talent, honesty and dedication made our major reno/addition so much easier. He was always thinking about what he could do to make it even better. His creativity is extraordinary and his custom work is unbelievable. … If anyone is looking for a contractor, you can't go wrong with Nathan!",
    author: 'Rose-Mary',
    location: 'Wiarton',
    source: 'Posted in Wiarton Area Tell and Sell',
  },
];

export default function Testimonials() {
  const single = testimonials.length === 1;

  return (
    <section className="bg-dekker-950 py-14 text-white md:py-28">
      <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${single ? 'max-w-4xl' : 'max-w-7xl'}`}>
        {/* One quote speaks for itself, so its heading is for screen readers only. */}
        {single ? <h2 className="sr-only">What clients say</h2> : <SectionHeading title="What clients say" tone="dark" />}

        <div className={single ? '' : 'mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3'}>
          {testimonials.map((t) => (
            <figure key={t.author + t.location} className={single ? '' : 'border-t border-white/15 pt-6'}>
              <blockquote
                className={`font-serif italic leading-relaxed text-white/90 ${
                  single ? 'text-xl sm:text-2xl md:text-[1.75rem] md:leading-relaxed' : 'text-xl'
                }`}
              >
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <figcaption className={`text-muted-dark ${single ? 'mt-6 sm:mt-8 sm:text-lg' : 'mt-5'}`}>
                <span className="font-semibold text-white">{t.author}</span>, {t.location}
                {t.source && <span className="block text-base">{t.source}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
