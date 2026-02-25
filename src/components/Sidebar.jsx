import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const studentLinks = [
    { path: '/student/dashboard', label: 'Available Courses', icon: '📚' },
    { path: '/student/schedule', label: 'My Schedule', icon: '📅' },
    { path: '/student/registered', label: 'Registered Courses', icon: '✅' }
  ];

  const adminLinks = [
    { path: '/admin/dashboard', label: 'Manage Courses', icon: '📚' },
    { path: '/admin/students', label: 'Students', icon: '👥' },
    { path: '/admin/conflicts', label: 'Conflict Reports', icon: '⚠️' }
  ];

  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className="w-64 bg-white shadow-lg h-[calc(100vh-4rem)] sticky top-16">
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          {user?.role === 'admin' ? 'Admin Panel' : 'Student Portal'}
        </h2>
        <nav className="space-y-2">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === link.path
                  ? 'bg-blue-100 text-blue-600 font-semibold'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="text-xl">{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
