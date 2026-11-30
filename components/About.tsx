import Image from 'next/image';
import { photos } from '@/lib/photos';

const photo = photos.logHomeWindingStair;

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
          className="aspect-[3/2] w-full rounded-[3px] object-cover object-[50%_60%] lg:col-span-2 lg:aspect-[4/5]"
        />

        <div className="lg:col-span-3">
          <h2 className="text-[2rem] font-bold leading-tight text-ink sm:text-4xl md:text-5xl">About Nathan</h2>
          <div className="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-muted sm:mt-6 sm:space-y-5 sm:text-lg">
            <p>
              I&apos;m a second-generation carpenter. When you hire Dekker Homes, you get me: I own the business and I
              do the carpentry myself. You won&apos;t be handed off to a project manager.
            </p>
            <p>
              I use traditional methods and care as much about the finish work as the framing. Whether it&apos;s an
              addition in Owen Sound, a cottage renovation in Sauble Beach or a staircase in Wiarton, I build it like
              it&apos;s going into my own home.
            </p>
            <p>
              No job is too big or too small. I&apos;ve done renovations worth several hundred thousand dollars, and
              I&apos;m just as glad to take on a small repair. My name is on the business, and I take that seriously.
            </p>
          </div>
          <p className="mt-6 font-serif text-2xl italic text-ink sm:mt-8">Nathan Dekker</p>
          <p className="text-muted">Owner &amp; Master Carpenter</p>
        </div>
      </div>
    </section>
  );
}
