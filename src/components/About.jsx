import StationHeader from './StationHeader.jsx';
import { stats, journey } from '../data/content.js';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <StationHeader sign="Station 1: Origin" title="A campus community that builds together">
          <p>
            Google Developer Groups on Campus are student-led communities for anyone curious about
            building with technology. At MSIT, developers, designers, writers and organisers ride
            the same train: we run workshops, study jams and info sessions, and we learn by
            shipping projects together.
          </p>
        </StationHeader>

        <ul className="milestones">
          {stats.map((s) => (
            <li key={s.label} className="milestone">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>

        <h3 className="journey-title">How the journey works</h3>
        <ol className="journey">
          {journey.map((step) => (
            <li key={step.name} style={{ '--stop': step.color }}>
              <h4>{step.name}</h4>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
