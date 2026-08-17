export default function SectionHeading({ kicker, title, description, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3 mb-12 ${alignment} ${className}`}>
      {kicker && <span className="section-kicker">{kicker}</span>}
      <h2 className="section-heading">{title}</h2>
      {description && (
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-base sm:text-lg">{description}</p>
      )}
    </div>
  );
}
