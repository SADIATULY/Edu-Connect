import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const location = useLocation();
    const token = localStorage.getItem('educonnect_token');
    const user = localStorage.getItem('educonnect_user');

    // If no token or user, redirect to sign in with return path
    if (!token || !user) {
        return (
            <Navigate
                to="/signin"
                state={{
                    message: 'Please sign in to access this page',
                    from: location.pathname
                }}
                replace
            />
        );
    }

    // If authenticated, render the child component
    return children;
};

export default ProtectedRoute;
