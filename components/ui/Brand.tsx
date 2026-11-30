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
      <h2 className={`text-[2rem] font-bold leading-tight sm:text-4xl md:text-5xl ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-3 text-[1.05rem] leading-relaxed sm:mt-4 sm:text-lg md:text-xl ${tone === 'dark' ? 'text-muted-dark' : 'text-muted'}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
