import { Route, Routes } from 'react-router-dom';
import Footer from '../components/common/Footer';
import Dashboard from '../components/user/Dashboard';
import Profile from '../components/user/Profile';
import Textbooks from '../components/user/Textbooks';
import Results from '../components/user/Results';
import Admissions from '../components/user/Admissions';
import AIAssistant from '../components/user/AIAssistant';
import News from '../components/user/News';
import CheckAdmissionStatus from '../components/admission/CheckAdmissionStatus';

const UserPanel = () => {
    return (
        <div className="user-panel">
            <main>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/textbooks" element={<Textbooks />} />
                    <Route path="/results" element={<Results />} />
                    <Route path="/admissions" element={<Admissions />} />
                    <Route path="/my-applications" element={<CheckAdmissionStatus />} />
                    <Route path="/ai-assistant" element={<AIAssistant />} />
                    <Route path="/news" element={<News />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
};

export default UserPanel;