"use client";

import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { SectionHeading } from '@/components/ui/Brand';
import { site } from '@/lib/site';

const field =
  'w-full rounded-[3px] border border-ink/15 bg-white px-4 py-3 text-lg text-ink placeholder:text-muted/60 outline-none transition focus:border-dekker-600 focus:ring-2 focus:ring-dekker-600/20';
const label = 'mb-1.5 block font-semibold text-ink';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!site.formspreeId) return setStatus('error');
    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: 'POST',
        body: new FormData(e.currentTarget),
        headers: { Accept: 'application/json' },
      });
      setStatus(res.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  }

  // The form stays hidden until a Formspree ID is set in lib/site.ts.
  const showForm = Boolean(site.formspreeId);

  const details = [
    { icon: Phone, label: 'Phone', value: site.phoneDisplay, href: site.phoneHref },
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: 'Service area', value: site.serviceAreaSummary },
    { icon: Clock, label: 'Hours', value: site.hours },
  ];

  return (
    <section id="contact" className="bg-white py-14 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:gap-20 lg:px-8">
        <div className={showForm ? 'lg:col-span-5' : 'lg:col-span-12'}>
          <SectionHeading
            title="Get in touch"
            intro={
              showForm
                ? "The quickest way to reach Nathan is by phone. You can also send the form and he'll get back to you."
                : 'For a quote or a question about your project, call or email Nathan directly.'
            }
          />

          <ul className={showForm ? 'mt-12 space-y-6' : 'mt-8 grid max-w-4xl gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6'}>
            {details.map(({ icon: Icon, label: l, value, href }) => {
              const body = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] bg-dekker-50 text-dekker-600 transition-colors group-hover:bg-dekker-600 group-hover:text-white">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{l}</span>
                    <span className="mt-0.5 block text-xl font-semibold text-ink">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={l}>
                  {href ? (
                    <a href={href} className="group flex items-center gap-5">
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-5">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {showForm && (
        <div className="lg:col-span-7">
          <div className="rounded-[3px] bg-paper p-6 sm:p-8 md:p-10">
            <h3 className="text-3xl font-bold text-ink">Request a quote</h3>
            {status === 'sent' ? (
              <div role="status" className="mt-6 text-lg leading-relaxed text-muted">
                <p className="font-semibold text-ink">Thanks, your message is on its way.</p>
                <p className="mt-2">
                  Nathan will get back to you soon. If it&apos;s urgent, call{' '}
                  <a href={site.phoneHref} className="font-semibold text-dekker-600 underline">{site.phoneDisplay}</a>.
                </p>
              </div>
            ) : (
              <form className="mt-8 space-y-6" onSubmit={onSubmit}>
                <input type="hidden" name="_subject" value="New quote request from the website" />
                {/* Spam trap: hidden from people, bots fill it in and Formspree drops the message */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={label}>Full name</label>
                    <input id="name" name="name" type="text" required autoComplete="name" className={field} placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="phone" className={label}>Phone</label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} placeholder="(519) 555-0123" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className={label}>Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="john@example.com" />
                </div>
                <div>
                  <label htmlFor="location" className={label}>Project location</label>
                  <input id="location" name="location" type="text" className={field} placeholder="e.g., Wiarton, Sauble Beach" />
                </div>
                <div>
                  <label htmlFor="description" className={label}>Project details</label>
                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={5}
                    className={`${field} resize-none`}
                    placeholder="What are you looking to get done?"
                  />
                </div>
                {status === 'error' && (
                  <p role="alert" className="rounded-[3px] border border-red-700/30 bg-red-50 px-4 py-3 text-ink">
                    Sorry, the message didn&apos;t go through. Please call Nathan at{' '}
                    <a href={site.phoneHref} className="font-semibold underline">{site.phoneDisplay}</a> or email{' '}
                    <a href={`mailto:${site.email}`} className="font-semibold underline">{site.email}</a>.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn w-full bg-dekker-600 text-white hover:bg-dekker-800 disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : 'Send'}
                </button>
              </form>
            )}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
