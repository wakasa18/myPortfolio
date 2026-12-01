/** Static, illustrative sales-forecast preview (sample data). No hooks, so it renders on the server. */
const history = [42, 45, 43, 48, 52, 50, 55, 58];
const forecast = [60, 62, 64, 66, 68, 70, 72];
const reorder = [
  { name: "Salbutamol 100 mcg", note: "Low stock", days: "Reorder now" },
  { name: "Mefenamic Acid 500 mg", note: "Fast mover", days: "Reorder in 4 days" },
  { name: "Paracetamol 500 mg", note: "Steady", days: "Reorder in 9 days" },
];

const W = 640, H = 250, L = 44, R = 16, T = 18, B = 34;
const all = [...history, ...forecast];
const min = 35, max = 80;
const x = (i: number) => L + (i / (all.length - 1)) * (W - L - R);
const y = (v: number) => T + (1 - (v - min) / (max - min)) * (H - T - B);
const line = (values: number[], offset: number) => values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i + offset).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
const bridge = `M${x(history.length - 1).toFixed(1)} ${y(history[history.length - 1]).toFixed(1)} L${x(history.length).toFixed(1)} ${y(forecast[0]).toFixed(1)}`;
const split = x(history.length - 1);

export function ForecastPreview() {
  return <section className="work-forecast" aria-labelledby="forecast-title">
    <div className="work-forecast-copy">
      <span className="work-forecast-kicker">04 — Sales forecasting</span>
      <h4 id="forecast-title">Demand, projected from past sales.</h4>
      <p>I built the forecasting module. It applies Holt’s linear trend (double exponential smoothing) to past sales to project the next periods, for the whole store and for each product, and it drives the reorder forecast.</p>
    </div>
    <figure className="work-forecast-figure">
      <div className="work-forecast-grid">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sample chart: weekly units sold rising from 42 to 58, with a dashed forecast continuing up to 72 over the next seven weeks.">
          {[40, 50, 60, 70, 80].map(tick => <g key={tick}>
            <line x1={L} x2={W - R} y1={y(tick)} y2={y(tick)} stroke="var(--line)" strokeWidth="1" />
            <text x={L - 8} y={y(tick) + 4} textAnchor="end" fontSize="11" fill="var(--portfolio-muted)">{tick}</text>
          </g>)}
          <line x1={split} x2={split} y1={T} y2={H - B} stroke="#6f7fbf" strokeWidth="1" strokeDasharray="3 4" />
          <text x={split - 8} y={T + 10} textAnchor="end" fontSize="11" fill="var(--portfolio-muted)">Past sales</text>
          <text x={split + 8} y={T + 10} fontSize="11" fill="var(--lavender)">Forecast</text>
          <path d={line(history, 0)} fill="none" stroke="#eef2ff" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          <path d={bridge} fill="none" stroke="var(--lavender)" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
          <path d={line(forecast, history.length)} fill="none" stroke="var(--lavender)" strokeWidth="2.5" strokeDasharray="6 6" strokeLinejoin="round" strokeLinecap="round" />
          {history.map((v, i) => <circle key={`h${i}`} cx={x(i)} cy={y(v)} r="3.5" fill="#eef2ff" />)}
          {forecast.map((v, i) => <circle key={`f${i}`} cx={x(i + history.length)} cy={y(v)} r="3.5" fill="var(--paper)" stroke="var(--lavender)" strokeWidth="2" />)}
          <text x={L} y={H - 10} fontSize="11" fill="var(--portfolio-muted)">Week 1</text>
          <text x={W - R} y={H - 10} textAnchor="end" fontSize="11" fill="var(--portfolio-muted)">Week 15</text>
        </svg>
        <div className="work-forecast-reorder">
          <p className="work-forecast-reorder-title">Reorder forecast</p>
          <ul>{reorder.map(item => <li key={item.name}><strong>{item.name}</strong><span>{item.note}</span><em>{item.days}</em></li>)}</ul>
        </div>
      </div>
      <figcaption>Illustrative preview · Sample data</figcaption>
    </figure>
  </section>;
}
