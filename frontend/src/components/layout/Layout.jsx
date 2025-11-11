import { Outlet } from 'react-router-dom';
import Navbar from '../common/Navbar';

const Layout = () => {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main className="pt-16">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
