import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, BookOpen, FileText, Newspaper, User, LogOut } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 shadow-md py-4 px-8 flex justify-between items-center z-50 transition-colors">
            <div className="flex items-center gap-8">
                <div className="text-2xl font-semibold text-primary dark:text-blue-400 flex items-center gap-2">
                    <GraduationCap className="w-7 h-7" />
                    <Link to="/" className="hover:text-primary-dark dark:hover:text-blue-300 transition-colors">EduConnect</Link>
                </div>
                <div className="hidden md:flex gap-6">
                    <Link
                        to="/"
                        className="text-gray-700 dark:text-gray-300 font-medium hover:text-primary dark:hover:text-blue-400 transition-colors flex items-center gap-1"
                    >
                        Home
                    </Link>
                    <Link
                        to="/textbooks"
                        className="text-gray-700 dark:text-gray-300 font-medium hover:text-primary dark:hover:text-blue-400 transition-colors flex items-center gap-1"
                    >
                        <BookOpen className="w-4 h-4" />
                        Textbooks
                    </Link>
                    <Link
                        to="/results"
                        className="text-gray-700 dark:text-gray-300 font-medium hover:text-primary dark:hover:text-blue-400 transition-colors flex items-center gap-1"
                    >
                        <FileText className="w-4 h-4" />
                        Results
                    </Link>
                    <Link
                        to="/admission-hub"
                        className="text-gray-700 dark:text-gray-300 font-medium hover:text-primary dark:hover:text-blue-400 transition-colors flex items-center gap-1"
                    >
                        <User className="w-4 h-4" />
                        Admissions
                    </Link>
                    <Link
                        to="/news"
                        className="text-gray-700 dark:text-gray-300 font-medium hover:text-primary dark:hover:text-blue-400 transition-colors flex items-center gap-1"
                    >
                        <Newspaper className="w-4 h-4" />
                        News
                    </Link>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <LanguageToggle />
                <ThemeToggle />
                {user ? (
                    <button
                        onClick={handleLogout}
                        className="px-5 py-2 bg-red-500 dark:bg-red-600 text-white rounded-lg hover:bg-red-600 dark:hover:bg-red-700 transition-colors font-medium flex items-center gap-2"
                    >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </button>
                ) : (
                    <>
                        <Link
                            to="/signin"
                            className="px-5 py-2 bg-primary dark:bg-blue-600 text-white rounded-lg hover:bg-primary-dark dark:hover:bg-blue-700 transition-colors font-medium"
                        >
                            Sign In
                        </Link>
                        <Link
                            to="/signup"
                            className="px-5 py-2 bg-green-500 dark:bg-green-600 text-white rounded-lg hover:bg-green-600 dark:hover:bg-green-700 transition-colors font-medium"
                        >
                            Get Started
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;