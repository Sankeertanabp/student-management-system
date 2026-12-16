import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, Users, ClipboardCheck, LogOut, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const signOut = () => { logout(); navigate('/login'); };
  return <div className="app-shell">
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><span className="brand-icon"><GraduationCap size={23}/></span><span>CampusDesk<small>STUDENT PORTAL</small></span></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>
        <NavLink to="/" end onClick={() => setOpen(false)}><LayoutDashboard size={18}/> Dashboard</NavLink>
        <NavLink to="/students" onClick={() => setOpen(false)}><Users size={18}/> Students</NavLink>
        <NavLink to="/attendance" onClick={() => setOpen(false)}><ClipboardCheck size={18}/> Attendance</NavLink>
      </nav>
      <div className="sidebar-bottom"><div className="avatar">{user?.name?.charAt(0)?.toUpperCase()}</div><div className="user-meta"><strong>{user?.name}</strong><span>{user?.role}</span></div><button className="icon-button" title="Sign out" onClick={signOut}><LogOut size={18}/></button></div>
    </aside>
    <main className="main-area"><header className="topbar"><button className="mobile-menu icon-button" onClick={() => setOpen(!open)}><Menu/></button><div><span className="eyebrow">ACADEMIC MANAGEMENT</span><strong>Welcome back, {user?.name?.split(' ')[0]}</strong></div><div className="topbar-right"><span className="status-dot"/> Workspace active</div></header><section className="page-content"><Outlet/></section></main>
  </div>;
}
