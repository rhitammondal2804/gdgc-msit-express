import StationHeader from './StationHeader.jsx';
import { photos } from '../data/content.js';

export default function Gallery() {
  if (photos.length === 0) return null;

  return (
    <section className="section section-alt" id="gallery">
      <div className="container">
        <StationHeader sign="Window view" title="Snapshots from the journey so far" />
        <ul className="gallery">
          {photos.map((photo) => (
            <li key={photo.src}>
              <img src={photo.src} alt={photo.caption} loading="lazy" />
              <span>{photo.caption}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
