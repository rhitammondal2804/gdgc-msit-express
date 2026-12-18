import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Field, { SelectField } from '../components/Field.jsx';
import { isDemo } from '../services/api.js';
import { friendlyError } from '../services/errors.js';
import { departments, domains, years } from '../data/content.js';

const EMPTY_FORM = {
  name: '',
  email: '',
  password: '',
  phone: '',
  department: departments[0],
  year: years[0],
  domain: domains[0].name,
};

export default function Login() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState(params.get('mode') === 'register' ? 'register' : 'login');
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const isRegister = mode === 'register';

  const bind = (name) => ({
    name,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  const switchMode = (next) => {
    setMode(next);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (isRegister) await register(form);
      else await login(form.email, form.password);
      navigate('/my-pass');
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="counter">
      <div className="counter-card">
        <p className="station-sign">Ticket counter</p>
        <h1>{isRegister ? 'Book your seat' : 'Welcome back, passenger'}</h1>

        <div className="tabs" role="tablist">
          <button type="button" role="tab" aria-selected={!isRegister} onClick={() => switchMode('login')}>
            Log in
          </button>
          <button type="button" role="tab" aria-selected={isRegister} onClick={() => switchMode('register')}>
            Register
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {isRegister && <Field label="Full name" autoComplete="name" required {...bind('name')} />}
          <Field label="Email" type="email" autoComplete="email" required {...bind('email')} />
          <Field
            label="Password"
            type="password"
            minLength={6}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            required
            {...bind('password')}
          />
          {isRegister && (
            <>
              <Field
                label="Phone"
                type="tel"
                pattern="[0-9]{10}"
                title="10-digit mobile number"
                required
                {...bind('phone')}
              />
              <div className="form-row">
                <SelectField label="Department" options={departments} {...bind('department')} />
                <SelectField label="Year" options={years} {...bind('year')} />
              </div>
              <SelectField label="Coach you want to join" options={domains.map((d) => d.name)} {...bind('domain')} />
            </>
          )}
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn btn-primary" disabled={busy}>
            {busy ? 'Please wait…' : isRegister ? 'Register and get my pass' : 'Log in'}
          </button>
        </form>

        {isDemo && (
          <p className="demo-note">
            Demo mode: accounts are saved in this browser only. Add Firebase keys to use the real database.
          </p>
        )}
        <p className="counter-foot">
          Core team? <Link to="/admin-login">Station master login</Link>
        </p>
      </div>
    </section>
  );
}
