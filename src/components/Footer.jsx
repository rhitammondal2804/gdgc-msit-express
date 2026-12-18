import { Link } from 'react-router-dom';
import { links } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="station-sign">Terminus</p>
          <p>
            GDG on Campus, Meghnad Saha Institute of Technology
            <br />
            Anandapur Road, Kolkata 700150
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          {links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
          ))}
          <Link to="/login">Member login</Link>
          <Link to="/admin-login">Station master login</Link>
        </nav>
      </div>
      <p className="container footer-note">Built with Love for GDG on Campus MSIT.</p>
    </footer>
  );
}
