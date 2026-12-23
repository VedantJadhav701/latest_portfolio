export type Bar = { label: string; value: number; text?: string };

/** One measure, every bar labelled with its value, bars start at zero. */
export default function BarChart({ title, bars, max }: { title: string; bars: Bar[]; max?: number }) {
  const top = max ?? Math.max(...bars.map((b) => b.value));
  return (
    <div className="chart">
      <p className="chart-title">{title}</p>
      <ul>
        {bars.map((b) => (
          <li key={b.label}>
            <span className="chart-label">{b.label}</span>
            <span className="chart-track">
              <span className="chart-bar" style={{ width: `${(b.value / top) * 100}%` }} />
            </span>
            <span className="chart-value">{b.text ?? b.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
