import { Link } from 'react-router-dom';
import Train from './Train.jsx';
import { domains } from '../data/content.js';
import { scrollToId } from '../utils.js';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="signboard">
          <span lang="hi">जीडीजीसी एमएसआईटी जं.</span>
          <strong>GDGC MSIT JN.</strong>
          <span lang="bn">জিডিজিসি এমএসআইটি জং.</span>
        </div>
        <h1>Your tech journey departs from platform 1.</h1>
        <p className="hero-lead">
          GDG on Campus MSIT is the student developer community at Meghnad Saha Institute of
          Technology, Kolkata. Pick a coach, learn Google technologies with your peers and build
          things people actually use.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/login?mode=register">Book your seat</Link>
          <button type="button" className="btn btn-ghost" onClick={() => scrollToId('about')}>
            See the route
          </button>
        </div>
      </div>

      <div className="hero-rail">
        <div className="wire" />
        <Train coaches={domains.slice(0, 4)} />
        <div className="track" />
        <div className="platform" />
      </div>
    </section>
  );
}
