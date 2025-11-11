import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
    return (
        <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary">Admin Panel</h2>
            </div>
            <nav>
                <ul className="space-y-2">
                    <li>
                        <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                            <i className="fas fa-tachometer-alt"></i> Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link to="/admin/users" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                            <i className="fas fa-users"></i> User Management
                        </Link>
                    </li>
                    <li>
                        <Link to="/admin/content" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                            <i className="fas fa-book"></i> Content Management
                        </Link>
                    </li>
                    <li>
                        <Link to="/admin/results" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                            <i className="fas fa-chart-bar"></i> Result Management
                        </Link>
                    </li>
                    <li>
                        <Link to="/admin/admissions" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                            <i className="fas fa-user-graduate"></i> Admission Management
                        </Link>
                    </li>
                    <li>
                        <Link to="/admin/analytics" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                            <i className="fas fa-chart-pie"></i> Analytics
                        </Link>
                    </li>
                    <li>
                        <Link to="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                            <i className="fas fa-cog"></i> Settings
                        </Link>
                    </li>
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;