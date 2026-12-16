import { useEffect, useState } from 'react';
import { Users, UserCheck, UserX, ClipboardCheck, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/dashboard/summary').then(({ data }) => setData(data)).catch((e) => setError(e.response?.data?.message || 'Could not load dashboard.')); }, []);
  if (error) return <div className="alert">{error}</div>;
  if (!data) return <div className="loading">Loading dashboard…</div>;
  const cards = [
    { label: 'Total students', value: data.totalStudents, icon: Users, tone: 'violet', note: 'All registered records' },
    { label: 'Active students', value: data.activeStudents, icon: UserCheck, tone: 'green', note: 'Currently active' },
    { label: 'Inactive students', value: data.inactiveStudents, icon: UserX, tone: 'orange', note: 'Not currently active' },
    { label: 'Attendance entries', value: data.attendanceCount, icon: ClipboardCheck, tone: 'blue', note: 'Records submitted' }
  ];
  return <><div className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>Dashboard</h1><p className="muted">A snapshot of your student community.</p></div><Link className="primary-button" to="/students">Manage students <ArrowUpRight size={17}/></Link></div><div className="stats-grid">{cards.map(({label,value,icon:Icon,tone,note})=><article className="stat-card" key={label}><div className={`stat-icon ${tone}`}><Icon size={20}/></div><span className="stat-label">{label}</span><strong className="stat-value">{value}</strong><span className="stat-note">{note}</span></article>)}</div><div className="content-card"><div className="card-heading"><div><h2>Recently added students</h2><p className="muted">The latest records in your workspace.</p></div><Link to="/students" className="text-link">View all <ArrowUpRight size={15}/></Link></div>{data.recentStudents.length ? <div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>ROLL NUMBER</th><th>DEPARTMENT</th><th>STATUS</th></tr></thead><tbody>{data.recentStudents.map(s=><tr key={s._id}><td><strong>{s.name}</strong></td><td>{s.rollNumber}</td><td>{s.department}</td><td><span className={`badge ${s.status==='Active'?'badge-green':'badge-gray'}`}>{s.status}</span></td></tr>)}</tbody></table></div> : <div className="empty-state"><Users size={30}/><strong>No student records yet</strong><span>Add your first student to populate the dashboard.</span><Link to="/students" className="text-link">Add a student</Link></div>}</div></>;
}
