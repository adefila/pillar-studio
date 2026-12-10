import GlassPhoto from './GlassPhoto';
import './process.css';

// Placeholder timings: edit to match the real way you run projects.
const steps: { title: string; text: string; time: string; photo: string; tint: string; bg: string; fg: string; pill: string; pillFg: string }[] = [
  { title: 'Listen', text: 'A short call and a written brief. We learn the business, the customer and what a win looks like.', time: 'Week 1', photo: '/photos/proc-1.webp', tint: '#de542d', bg: '#e5dccb', fg: '#14110f', pill: '#14110f', pillFg: '#ffffff' },
  { title: 'Design', text: 'Layouts for the key pages, reviewed with you before any code is written.', time: 'Weeks 1 to 2', photo: '/photos/proc-2.webp', tint: '#de542d', bg: '#14110f', fg: '#ffffff', pill: '#de542d', pillFg: '#14110f' },
  { title: 'Build', text: 'We build it in Astro, test it on real devices and load in your content. You see progress every Thursday.', time: 'Weeks 2 to 3', photo: '/photos/proc-3.webp', tint: '#f6f2ea', bg: '#de542d', fg: '#14110f', pill: '#14110f', pillFg: '#ffffff' },
  { title: 'Launch', text: 'Go-live checks, redirects, analytics and a handover so your team can edit with confidence.', time: 'Week 3', photo: '/photos/proc-4.webp', tint: '#e5dccb', bg: '#b9411f', fg: '#ffffff', pill: '#f6f2ea', pillFg: '#14110f' },
];

// Cards stack as you scroll: each one sticks and the next slides over it.
export default function ProcessCards() {
  return (
    <div className="pc">
      {steps.map((s, i) => (
        <article key={s.title} className="pc-card" style={{ background: s.bg, color: s.fg, top: `${96 + i * 22}px` }}>
          <div className="pc-text">
            <span className="pc-num">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="pc-time" style={{ background: s.pill, color: s.pillFg }}>
              {s.time}
            </span>
          </div>
          <div className="pc-art">
            <GlassPhoto src={s.photo} tint={s.tint} />
          </div>
        </article>
      ))}
    </div>
  );
}
