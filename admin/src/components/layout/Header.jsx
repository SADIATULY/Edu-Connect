import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiBell, FiUser, FiLogOut, FiSettings } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="h-16 bg-white shadow-sm border-b border-gray-200 px-6 flex items-center justify-between">
            {/* Left Section */}
            <div className="flex items-center">
                <h2 className="text-xl font-semibold text-gray-800">Admin Panel</h2>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
                {/* Notifications */}
                <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <FiBell className="text-xl" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* User Profile Dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setShowDropdown(!showDropdown)}
                        className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-medium">
                            {user?.name?.[0]?.toUpperCase() || 'A'}
                        </div>
                        <div className="text-left hidden md:block">
                            <p className="text-sm font-medium text-gray-700">{user?.name || 'Admin'}</p>
                            <p className="text-xs text-gray-500">{user?.role || 'Administrator'}</p>
                        </div>
                    </button>

                    {/* Dropdown Menu */}
                    {showDropdown && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 animate-slide-down z-50">
                            <Link
                                to="/profile"
                                className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                                onClick={() => setShowDropdown(false)}
                            >
                                <FiUser />
                                <span>Profile</span>
                            </Link>
                            <Link
                                to="/settings"
                                className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                                onClick={() => setShowDropdown(false)}
                            >
                                <FiSettings />
                                <span>Settings</span>
                            </Link>
                            <hr className="my-2 border-gray-200" />
                            <button
                                onClick={() => {
                                    setShowDropdown(false);
                                    logout();
                                    navigate('/login');
                                }}
                                className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                            >
                                <FiLogOut />
                                <span>Logout</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
