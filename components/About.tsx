import Image from 'next/image';
import { photos } from '@/lib/photos';

const photo = photos.carpenterOnSite;

export default function About() {
  return (
    <section id="about" className="bg-white py-14 md:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-5 lg:gap-16 lg:px-8">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 420px, 100vw"
          className="aspect-[3/2] w-full rounded-[3px] object-cover object-[50%_42%] lg:col-span-2 lg:aspect-[4/5]"
        />

        <div className="lg:col-span-3">
          <h2 className="text-[2rem] font-bold leading-tight text-ink sm:text-4xl md:text-5xl">About Nathan</h2>
          <div className="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-muted sm:mt-6 sm:space-y-5 sm:text-lg">
            <p>
              I learned carpentry working alongside my dad, and I&apos;m grateful to still be doing it today. Dekker Homes
              is a hands-on shop. I run the business and do the work myself, so the person who quotes your project is the
              one who builds it.
            </p>
            <p>
              I stick to traditional methods and don&apos;t cut corners, from rough framing to finish work. Whether
              it&apos;s an addition in Owen Sound, a cottage reno in Sauble Beach, or a staircase in Wiarton, I treat
              every home with respect.
            </p>
            <p>
              Some jobs are full renovations, and others are small repairs. Either way, my name is on the work, and I
              stand behind it.
            </p>
          </div>
          <p className="mt-6 font-serif text-2xl italic text-ink sm:mt-8">Nathan Dekker</p>
          <p className="text-muted">Owner &amp; Master Carpenter</p>
        </div>
      </div>
    </section>
  );
}
