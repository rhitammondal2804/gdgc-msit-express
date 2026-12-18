import StationHeader from './StationHeader.jsx';
import { events } from '../data/content.js';
import { useInView } from '../hooks/useInView.js';

export default function Timetable() {
  const [boardRef, live] = useInView();

  return (
    <section className="section section-board" id="timetable">
      <div className="container">
        <StationHeader sign="Station 3: Timetable" title="Every event is a train we have run">
          <p>Workshops, info sessions and open days from the GDGC MSIT line.</p>
        </StationHeader>

        <div ref={boardRef} className={`board${live ? ' is-live' : ''}`}>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Event</th>
                <th>Platform</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e, i) => (
                <tr key={e.name} style={{ '--i': i }}>
                  <td>{e.date}</td>
                  <td>{e.name}</td>
                  <td>{e.platform}</td>
                  <td>
                    <span className={`status ${e.upcoming ? 'status-soon' : 'status-done'}`}>
                      {e.upcoming ? 'Boarding soon' : 'Departed'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
