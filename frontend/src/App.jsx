import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Attendance from './pages/Attendance';

export default function App() {
  const { user } = useAuth();
  return <Routes>
    <Route path="/login" element={user?<Navigate to="/" replace/>:<Auth mode="login"/>}/>
    <Route path="/register" element={user?<Navigate to="/" replace/>:<Auth mode="register"/>}/>
    <Route path="/" element={<ProtectedRoute><Layout/></ProtectedRoute>}>
      <Route index element={<Dashboard/>}/>
      <Route path="students" element={<Students/>}/>
      <Route path="attendance" element={<Attendance/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
