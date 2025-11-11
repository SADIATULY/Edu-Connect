import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { motion } from 'framer-motion';
import { Loader2, CheckCircle } from 'lucide-react';

const GoogleAuthSuccess = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { setUser, setToken } = useAuth();

    useEffect(() => {
        const token = searchParams.get('token');
        const userParam = searchParams.get('user');

        if (token && userParam) {
            try {
                const user = JSON.parse(decodeURIComponent(userParam));

                // Save to localStorage
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));

                // Update auth context
                setToken(token);
                setUser(user);

                // Show success message
                setTimeout(() => {
                    // Redirect based on role
                    if (user.role === 'admin') {
                        navigate('/admin/dashboard');
                    } else {
                        navigate('/user/dashboard');
                    }
                }, 1500);
            } catch (error) {
                console.error('Error parsing user data:', error);
                navigate('/signin?error=authentication_failed');
            }
        } else {
            navigate('/signin?error=missing_credentials');
        }
    }, [searchParams, navigate, setUser, setToken]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center py-12 px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-12 text-center max-w-md"
            >
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="inline-block mb-6"
                >
                    <Loader2 className="w-16 h-16 text-blue-600" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        Authentication Successful!
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                        Redirecting to your dashboard...
                    </p>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default GoogleAuthSuccess;
