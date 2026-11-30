import Image from 'next/image';
import { photos } from '@/lib/photos';

const photo = photos.logHomeWindingStair;

export default function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:gap-16 lg:px-8">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 1024px) 420px, 100vw"
          className="aspect-[4/5] w-full rounded-[3px] object-cover lg:col-span-2"
        />

        <div className="lg:col-span-3">
          <h2 className="text-4xl font-bold leading-tight text-ink md:text-5xl">About Nathan</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m a second-generation builder, and I started Dekker Homes and Renovations on a simple idea: when
              you hire me, you get me. You won&apos;t be handed off to a project manager. I own the business, and
              I&apos;m the one doing the carpentry.
            </p>
            <p>
              I&apos;m on site every day. I use traditional building methods and care as much about the finish work as
              the framing. Whether it&apos;s an addition in Owen Sound, a cottage renovation in Sauble Beach, or a
              custom staircase in Wiarton, I build it like it&apos;s going into my own home.
            </p>
            <p>
              No job is too big or too small. I&apos;ve done renovations worth several hundred thousand dollars, and
              I&apos;m just as glad to take on a small repair. Either way, you can expect clear communication, a clean
              job site, and someone who listens.
            </p>
            <p>My name is on the business, and I take that seriously.</p>
          </div>
          <p className="mt-8 font-serif text-2xl italic text-ink">Nathan Dekker</p>
          <p className="text-muted">Owner &amp; Master Carpenter</p>
        </div>
      </div>
    </section>
  );
}
