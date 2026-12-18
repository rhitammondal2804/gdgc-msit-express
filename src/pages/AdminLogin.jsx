import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Field from '../components/Field.jsx';
import { isDemo } from '../services/api.js';
import { demoAdmin } from '../services/demoApi.js';
import { friendlyError } from '../services/errors.js';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { adminLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await adminLogin(email, password);
      navigate('/admin');
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="counter counter-admin">
      <div className="counter-card">
        <p className="station-sign">Staff only</p>
        <h1>Station master login</h1>
        <p className="counter-intro">For GDGC MSIT admins. Members log in at the ticket counter.</p>

        <form className="form" onSubmit={handleSubmit}>
          <Field label="Admin email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Field label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn btn-primary" disabled={busy}>
            {busy ? 'Checking…' : 'Open the control room'}
          </button>
        </form>

        {isDemo && (
          <p className="demo-note">
            Demo admin: {demoAdmin.email} / {demoAdmin.password}
          </p>
        )}
      </div>
    </section>
  );
}
