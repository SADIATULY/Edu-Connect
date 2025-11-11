import { NavLink } from 'react-router-dom';
import {
    FiHome,
    FiUsers,
    FiFileText,
    FiAward,
    FiBookOpen,
    FiSettings
} from 'react-icons/fi';

const Sidebar = () => {
    const navItems = [
        { to: '/dashboard', icon: FiHome, label: 'Dashboard' },
        { to: '/users', icon: FiUsers, label: 'User Management' },
        { to: '/admissions', icon: FiFileText, label: 'Admissions' },
        { to: '/results', icon: FiAward, label: 'Results' },
        { to: '/content', icon: FiBookOpen, label: 'Content' },
        { to: '/settings', icon: FiSettings, label: 'Settings' },
    ];

    return (
        <aside className="w-64 bg-white shadow-lg">
            {/* Logo */}
            <div className="h-16 flex items-center justify-center border-b border-gray-200">
                <h1 className="text-2xl font-bold text-primary-600">EduConnect</h1>
            </div>

            {/* Navigation */}
            <nav className="p-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive
                                ? 'bg-primary-600 text-white shadow-md'
                                : 'text-gray-700 hover:bg-gray-100'
                            }`
                        }
                    >
                        <item.icon className="text-xl" />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
                <p className="text-xs text-center text-gray-500">
                    © 2024 EduConnect Admin
                </p>
            </div>
        </aside>
    );
};

export default Sidebar;
