import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { friendlyError } from '../services/errors.js';
import { domains } from '../data/content.js';
import { formatDate } from '../utils.js';

const COLUMNS = [
  ['Name', (m) => m.name],
  ['Email', (m) => m.email],
  ['Phone', (m) => m.phone],
  ['Department', (m) => m.department],
  ['Year', (m) => m.year],
  ['Coach', (m) => m.domain],
  ['Joined', (m) => formatDate(m.createdAt)],
];

export default function Admin() {
  const [members, setMembers] = useState([]);
  const [status, setStatus] = useState('loading');
  const [search, setSearch] = useState('');

  const loadMembers = useCallback(async () => {
    setStatus('loading');
    try {
      setMembers(await api.listMembers());
      setStatus('ready');
    } catch (err) {
      setStatus(friendlyError(err));
    }
  }, []);

  useEffect(() => {
    loadMembers();
  }, [loadMembers]);

  const term = search.trim().toLowerCase();
  const shown = members.filter((m) =>
    [m.name, m.email, m.department, m.domain].some((v) => v?.toLowerCase().includes(term))
  );
  const counts = domains.map((d) => ({
    ...d,
    count: members.filter((m) => m.domain === d.name).length,
  }));
  const maxCount = Math.max(1, ...counts.map((c) => c.count));

  return (
    <section className="page page-wide">
      <div className="admin-head">
        <div>
          <p className="station-sign">Control room</p>
          <h1>{members.length} passengers on board</h1>
        </div>
        <div className="admin-tools">
          <label className="sr-only" htmlFor="member-search">Search members</label>
          <input
            id="member-search"
            type="search"
            placeholder="Search name, email, coach"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="button" className="btn btn-ghost btn-small" onClick={loadMembers}>Refresh</button>
        </div>
      </div>

      <ul className="coach-bars">
        {counts.map((c) => (
          <li key={c.id}>
            <span>{c.code} {c.name}</span>
            <span className="bar"><i style={{ width: `${(c.count / maxCount) * 100}%`, background: c.color }} /></span>
            <strong>{c.count}</strong>
          </li>
        ))}
      </ul>

      {status === 'loading' && <p className="page-status">Loading the passenger list…</p>}
      {status !== 'loading' && status !== 'ready' && <p className="form-error" role="alert">{status}</p>}
      {status === 'ready' && shown.length === 0 && (
        <p className="page-status">{term ? 'No passengers match that search.' : 'No members yet. Share the registration link to fill the train.'}</p>
      )}
      {status === 'ready' && shown.length > 0 && (
        <div className="members-wrap">
          <table className="members">
            <thead>
              <tr>{COLUMNS.map(([label]) => <th key={label}>{label}</th>)}</tr>
            </thead>
            <tbody>
              {shown.map((m) => (
                <tr key={m.id}>
                  {COLUMNS.map(([label, get]) => <td key={label} data-label={label}>{get(m)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
