import { Routes, Route } from 'react-router-dom';
import Dashboard from '@/pages/Admin/Dashboard.jsx';
import UsersList from '@/pages/Admin/UsersList.jsx';
import PrestatairesList from '@/pages/Admin/PrestatairesList.jsx';
import ProjectsList from '@/pages/Admin/ProjectsList.jsx';
import TicketsList from '@/pages/Admin/TicketsList.jsx';

export default function AdminRoutes() {
  return (
    <>
      <Route path="/" element={<Dashboard />} />
      <Route path="/prestataires" element={<PrestatairesList />} />
      <Route path="/projects" element={<ProjectsList />} />
      <Route path="/tickets" element={<TicketsList />} />
      <Route path="/users" element={<UsersList />} />
    </>
  );
}