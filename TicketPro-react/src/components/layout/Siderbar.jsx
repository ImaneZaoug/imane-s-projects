import { Link, useLocation } from 'react-router-dom';

const Siderbar = () => {
  const { pathname } = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/Admin' },
    { name: 'Prestataires', path: '/Admin/prestataires' },
    { name: 'Projects', path: '/Admin/projects' },
    { name: 'Tickets', path: '/Admin/tickets' },
    { name: 'Utilisateurs', path: '/Admin/users' },
  ];

  return (
    <div className="w-64 bg-white shadow-md h-screen p-6 fixed">
      <h2 className="text-2xl font-bold mb-8 text-blue-600 border-b pb-4">Admin Panel</h2>
      <ul className="space-y-2">
        {navItems.map(item => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`block p-3 rounded-lg transition-colors ${
                pathname === item.path 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Siderbar;
