import { Link } from 'react-router-dom';
import StationHeader from './StationHeader.jsx';
import { crew } from '../data/content.js';
import { initials } from '../utils.js';

export default function Crew() {
  return (
    <section className="section" id="crew">
      <div className="container">
        <StationHeader sign="Station 4: Crew room" title="The crew keeping the line running" />

        <ul className="crew">
          {crew.map((person) => (
            <li key={person.name} className="ticket" style={{ '--tc': person.color, '--tc-ink': person.ink }}>
              <span className="avatar" aria-hidden="true">{initials(person.name)}</span>
              <span>
                <strong>{person.name}</strong>
                <span className="ticket-role">{person.role}</span>
              </span>
            </li>
          ))}
          <li className="ticket ticket-open">
            <span>
              <strong>Your seat in the crew</strong>
              <span className="ticket-role">
                Members can apply for the core team each tenure. <Link to="/login?mode=register">Start as a member</Link>
              </span>
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
