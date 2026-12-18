import StationHeader from './StationHeader.jsx';
import { faqs } from '../data/content.js';

export default function Enquiry() {
  return (
    <section className="section section-alt" id="enquiry">
      <div className="container">
        <StationHeader sign="Station 5: Enquiry" title="Questions passengers ask" />
        <div className="faq">
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
