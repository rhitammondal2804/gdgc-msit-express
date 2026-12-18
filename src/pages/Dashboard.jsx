import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import BoardingPass from '../components/BoardingPass.jsx';
import { api } from '../services/api.js';
import { domains } from '../data/content.js';
import { formatDate } from '../utils.js';

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [member, setMember] = useState(undefined);

  useEffect(() => {
    api.getMember(user.uid).then(setMember).catch(() => setMember(null));
  }, [user.uid]);

  if (member === undefined) return <p className="page-status">Printing your boarding pass…</p>;

  if (!member) {
    return (
      <section className="page">
        <h1>No passenger profile on this account</h1>
        {isAdmin
          ? <p>You are logged in as station master. <Link to="/admin">Open the control room</Link>.</p>
          : <p><Link to="/login?mode=register">Register as a member</Link> to get a boarding pass.</p>}
      </section>
    );
  }

  const coach = domains.find((d) => d.name === member.domain);
  const rows = [
    ['Coach', member.domain],
    ['Department', member.department],
    ['Year', member.year],
    ['Boarded on', formatDate(member.createdAt)],
    ['Ticket no.', member.id.slice(0, 8).toUpperCase()],
  ];

  return (
    <section className="page">
      <p className="station-sign">Platform 1</p>
      <h1>You are on board, {member.name.split(' ')[0]}.</h1>
      <p className="page-lead">Keep this pass handy. Upcoming events appear on the timetable on the home page.</p>
      <div className="pass-wrap">
        <BoardingPass name={member.name} rows={rows} code={coach?.code ?? '—'} />
      </div>
    </section>
  );
}
