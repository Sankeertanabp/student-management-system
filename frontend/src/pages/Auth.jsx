import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Auth({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setError(''); setBusy(true);
    try { if (isRegister) await register(form); else await login({ email: form.email, password: form.password }); navigate('/'); }
    catch (err) { setError(err.response?.data?.message || 'Unable to continue. Check your connection and try again.'); }
    finally { setBusy(false); }
  };
  return <div className="auth-page"><div className="auth-art"><div className="auth-brand"><GraduationCap size={27}/> CampusDesk</div><div className="art-copy"><span className="pill light-pill">STUDENT MANAGEMENT, SIMPLIFIED</span><h1>Make every<br/>student count.</h1><p>A clear, connected workspace to manage student records and attendance with confidence.</p><div className="art-stat"><strong>One workspace.</strong><span>All your academic essentials.</span></div></div><div className="art-footer">Organised records. Better outcomes.</div></div><div className="auth-panel"><form className="auth-card" onSubmit={submit}><span className="eyebrow">WELCOME TO CAMPUSDESK</span><h2>{isRegister ? 'Create your account' : 'Sign in to your workspace'}</h2><p className="muted">{isRegister ? 'Register as a teacher to get started.' : 'Enter your credentials to continue.'}</p>{error && <div className="alert">{error}</div>}{isRegister && <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Your name" required maxLength="80"/></label>}<label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="you@college.edu" required/></label><label>Password<input type="password" name="password" value={form.password} onChange={change} placeholder="At least 8 characters" required minLength="8"/></label><button className="primary-button full-button" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'} <ArrowRight size={17}/></button><p className="auth-switch">{isRegister ? 'Already have an account?' : 'New to CampusDesk?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create an account'}</Link></p></form></div></div>;
}
