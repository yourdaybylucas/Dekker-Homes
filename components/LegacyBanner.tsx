import { ShieldCheck } from 'lucide-react';

export default function LegacyBanner() {
  const items = [
    { value: '2nd', label: 'generation carpenter' },
    { value: '35', label: 'years in Wiarton' },
    { value: <ShieldCheck className="h-10 w-10" strokeWidth={2} aria-hidden="true" />, label: 'Fully licensed & insured' },
  ];

  return (
    <section className="border-y border-ink/10 bg-white">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-ink/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-4 py-6 sm:justify-center sm:px-4">
            <span className="flex min-w-12 justify-center font-display text-4xl font-bold text-dekker-600">
              {item.value}
            </span>
            <span className="text-lg text-ink">{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
