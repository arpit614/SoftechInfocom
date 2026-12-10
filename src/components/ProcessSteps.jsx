/** A numbered sequence of steps. The numbers are real: the order matters. */
export default function ProcessSteps({ steps, onDark = false }) {
  return (
    <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((s, i) => (
        <li key={s.title} className={`border-t pt-5 ${onDark ? 'border-white/40' : 'border-ink'}`}>
          <span className={`font-mono text-sm ${onDark ? 'text-white/60' : 'text-muted'}`}>{String(i + 1).padStart(2, '0')}</span>
          <h3 className={`mt-6 text-xl font-semibold ${onDark ? 'text-white' : ''}`}>{s.title}</h3>
          <p className={`mt-2 text-[15px] ${onDark ? 'text-white/75' : ''}`}>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
