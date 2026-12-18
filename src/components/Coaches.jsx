import { useState } from 'react';
import StationHeader from './StationHeader.jsx';
import { domains } from '../data/content.js';

export default function Coaches() {
  const [openId, setOpenId] = useState(null);

  return (
    <section className="section section-alt" id="coaches">
      <div className="container">
        <StationHeader sign="Station 2: Coach yard" title="Pick the coach you want to ride in">
          <p>Every domain is a coach on the same train. Open one to see the stops on its line.</p>
        </StationHeader>

        <div className="coaches">
          {domains.map((d) => {
            const open = openId === d.id;
            return (
              <article
                key={d.id}
                className={`coach${open ? ' is-open' : ''}`}
                style={{ '--coach': d.color, '--coach-ink': d.ink }}
              >
                <button
                  type="button"
                  className="coach-body"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : d.id)}
                >
                  <span className="coach-windows" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((n) => <i key={n} />)}
                  </span>
                  <span className="coach-code">{d.code}</span>
                  <span className="coach-name">{d.name}</span>
                  <span className="coach-tagline">{d.tagline}</span>
                  <span className="coach-toggle">{open ? 'Hide stops' : 'See stops'}</span>
                </button>
                <div className="coach-drawer" aria-hidden={!open}>
                  <div>
                    <ol className="coach-stops">
                      {d.stops.map((stop) => <li key={stop}>{stop}</li>)}
                    </ol>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
