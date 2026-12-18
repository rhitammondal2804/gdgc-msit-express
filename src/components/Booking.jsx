import { Link } from 'react-router-dom';
import BoardingPass from './BoardingPass.jsx';

const SAMPLE_ROWS = [
  ['From', 'Day one'],
  ['To', 'Your first project'],
  ['Fare', 'Free'],
  ['Seats', 'Open'],
];

export default function Booking() {
  return (
    <section className="section booking" id="booking">
      <div className="container booking-inner">
        <div>
          <p className="station-sign">Station 6: Booking counter</p>
          <h2>Get your boarding pass</h2>
          <p>
            Register as a member to get event updates, join a coach and track your journey with
            GDGC MSIT. It takes under a minute.
          </p>
          <Link className="btn btn-dark" to="/login?mode=register">Register as a member</Link>
        </div>
        <div className="booking-pass">
          <BoardingPass name="Your name here" rows={SAMPLE_ROWS} code="ANY" />
        </div>
      </div>
    </section>
  );
}
