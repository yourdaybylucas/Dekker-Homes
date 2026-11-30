/** Section title with an optional short intro. Kept plain on purpose. */
export function SectionHeading({
  title,
  intro,
  tone = 'light',
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: 'light' | 'dark';
}) {
  return (
    <div className="max-w-2xl">
      <h2 className={`text-4xl font-bold leading-tight md:text-5xl ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed md:text-xl ${tone === 'dark' ? 'text-muted-dark' : 'text-muted'}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
