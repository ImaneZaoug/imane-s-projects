import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Admin Imports
import AdminLayout from '@/components/layout/AdminLayout.jsx';
import Dashboard from '@/pages/Admin/dashboard/Dashboard.jsx';
import UsersList from '@/pages/Admin/users/UsersList.jsx';
import PrestatairesList from '@/pages/Admin/prestataires/PrestatairesList.jsx';
import ProjectsList from '@/pages/Admin/projects/ProjectsList.jsx';
import TicketsList from '@/pages/Admin/tickets/TicketsList.jsx';
import EditPrestataire from '@/pages/Admin/prestataires/EditPrestataire.jsx';
import AjouterPrestataire from '@/pages/Admin/prestataires/AjouterPrestataire.jsx';
import AjouterProject from '@/pages/Admin/projects/AjouterProject.jsx';
import EditProject from '@/pages/Admin/projects/EditProject.jsx';
import EditUser from '@/pages/Admin/users/EditUser.jsx';
import AddUser from '@/pages/Admin/users/AddUser.jsx';
import TicketDetail from '@/components/Tickets/TicketDetail.jsx';
import EditTicket from '@/pages/Admin/tickets/EditTicket.jsx';

// General Auth & Home
import HomePage from './components/home/HomePage';
import Login from '@/components/auth/Login';
import Logout from '@/components/auth/Logout';

// Prestataire
import PrestataireHome from './components/prestataire/PrestataireHome';
import CreateTicket from './components/prestataire/CreateTicket';
import PrestataireTickets from './components/prestataire/TicketsList';
import Profile from './components/prestataire/Profile';

// User
import UserHome from './components/user/UserHome';
import UserTickets from './components/user/UserTickets';
import UserProfile from './components/user/UserProfile';

import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<HomePage />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />


        {/* Admin Dashboard Layout */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<UsersList />} />
          <Route path="prestataires" element={<PrestatairesList />} />
          <Route path="projects" element={<ProjectsList />} />
          <Route path="tickets" element={<TicketsList />} />
        </Route>

        {/* Admin Actions (Outside of Layout if needed) */}
        <Route path="/prestataires/add" element={<AjouterPrestataire />} />
        <Route path="/prestataires/edit/:id" element={<EditPrestataire />} />
        <Route path="/projects/add" element={<AjouterProject />} />
        <Route path="/projects/edit/:id" element={<EditProject />} />
        <Route path="/users/add" element={<AddUser />} />
        <Route path="/users/edit/:id" element={<EditUser />} />
        <Route path="/tickets/:id" element={<TicketDetail />} />
        <Route path="/tickets/edit/:id" element={<EditTicket />} />

        {/* Prestataire Routes */}
        <Route path="/prestataire" element={<PrestataireHome />} />
        <Route path="/prestataire/create-ticket" element={<CreateTicket />} />
        <Route path="/prestataire/tickets" element={<PrestataireTickets />} />
        <Route path="/prestataire/profile" element={<Profile />} />
        {/* User Routes */}
        <Route path="/user" element={<UserHome />} />
        <Route path="/user/tickets" element={<UserTickets />} />
        <Route path="/user/profile" element={<UserProfile />} />
      </Routes>
    </Router>
  );
}

export default App;






















// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// <<<<<<< HEAD
// import AdminLayout from '@/components/layout/AdminLayout.jsx';
// import Dashboard from '@/pages/Admin/Dashboard.jsx';
// import UsersList from '@/pages/Admin/UsersList.jsx';
// import PrestatairesList from '@/pages/Admin/PrestatairesList.jsx';
// import ProjectsList from '@/pages/Admin/ProjectsList.jsx';
// import TicketsList from '@/pages/Admin/TicketsList.jsx';
// import EditPrestataire from '@/pages/Admin/EditPrestataire.jsx';
// import AjouterPrestataire from '@/pages/Admin/AjouterPrestataire.jsx';
// import AjouterProject from '@/pages/Admin/AjouterProject.jsx';
// import EditProject from '@/pages/Admin/EditProject.jsx';
// import EditUser from '@/pages/Admin/EditUser.jsx';
// import AddUser from '@/pages/Admin/AddUser.jsx';
// import ViewTicket from '@/pages/Admin/ViewTicket.jsx';
// import EditTicket from '@/pages/Admin/EditTicket.jsx';
// import Login from '@/Login.jsx';
// import Register from '@/Register.jsx';
// =======
// import './App.css';
// import Login from './components/auth/Login';
// import Register from './components/auth/Register';
// import PrestataireHome from './components/prestataire/PrestataireHome';
// import CreateTicket from './components/prestataire/CreateTicket';
// import TicketsList from './components/prestataire/TicketsList';
// import Profile from './components/prestataire/Profile';
// import UserHome from './components/user/UserHome';
// import UserTickets from './components/user/UserTickets';
// import UserProfile from './components/user/UserProfile';
// import HomePage from './components/home/HomePage';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import '@fortawesome/fontawesome-free/css/all.min.css';
// >>>>>>> eabe4c25e9a2a324646b5d4b016812b8b26a355f

// function App() {
//   return (
//     <Router>
//       <Routes>
// <<<<<<< HEAD
//         <Route path="/Admin" element={<AdminLayout />}>
//           <Route index element={<Dashboard />} />
//           <Route path="prestataires" element={<PrestatairesList />} />

//           <Route path="projects" element={<ProjectsList />} />
//           <Route path="tickets" element={<TicketsList />} />
//           <Route path="users" element={<UsersList />} />
//         </Route>
//         <Route path="/prestataires/add" element={<AjouterPrestataire />} />
//         <Route path="/prestataires/edit/:id" element={<EditPrestataire />} /> {/* <-- Required */}
//         <Route path="/projects/add" element={<AjouterProject />} />
//         <Route path="/projects/edit/:id" element={<EditProject />} />
//         <Route path="/users/add" element={<AddUser />} />
//         <Route path="/users/edit/:id" element={<EditUser />} />
//         <Route path="/tickets/edit/:id" element={<EditTicket />} />
//         <Route path="/tickets/view/:id" element={<ViewTicket />} />
//         <Route path="/" element={<AdminLayout />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
// =======
//         {/* Home Page */}
//         <Route path="/" element={<HomePage />} />
        
//         {/* Auth Routes */}
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
        
//         {/* Prestataire Routes */}
//         <Route path="/prestataire" element={<PrestataireHome />} />
//         <Route path="/prestataire/create-ticket" element={<CreateTicket />} />
//         <Route path="/prestataire/tickets" element={<TicketsList />} />
//         <Route path="/prestataire/profile" element={<Profile />} />
        
//         {/* User (Developer) Routes */}
//         <Route path="/user" element={<UserHome />} />
//         <Route path="/user/tickets" element={<UserTickets />} />
//         <Route path="/user/profile" element={<UserProfile />} />
// >>>>>>> eabe4c25e9a2a324646b5d4b016812b8b26a355f
//       </Routes>
//     </Router>
//   );
// }

// <<<<<<< HEAD
// export default App;
// =======
// export default App;
// >>>>>>> eabe4c25e9a2a324646b5d4b016812b8b26a355f
