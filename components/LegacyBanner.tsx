import { ShieldCheck } from 'lucide-react';

export default function LegacyBanner() {
  const items = [
    { value: '2nd', label: 'generation carpenter' },
    { value: '35', label: 'years in Wiarton' },
    {
      value: <ShieldCheck className="h-7 w-7 sm:h-10 sm:w-10" strokeWidth={2} aria-hidden="true" />,
      label: 'Licensed & insured',
    },
  ];

  return (
    <section className="border-y border-ink/10 bg-white">
      {/* Phones: three short columns in one row. Larger screens: number beside label. */}
      <ul className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-ink/10 px-2 sm:px-6 lg:px-8">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex flex-col items-center gap-1 px-2 py-4 text-center sm:flex-row sm:justify-center sm:gap-4 sm:px-4 sm:py-6 sm:text-left"
          >
            <span className="flex h-9 items-center justify-center font-display text-3xl font-bold text-dekker-600 sm:h-auto sm:min-w-12 sm:text-4xl">
              {item.value}
            </span>
            <span className="text-sm leading-snug text-ink sm:text-lg">{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
