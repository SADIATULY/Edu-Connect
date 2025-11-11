import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import UserPanel from './pages/UserPanel';
import SignIn from './components/auth/SignIn';
import SignUp from './components/auth/SignUp';
import ForgotPassword from './components/auth/ForgotPassword';
import GoogleAuthSuccess from './components/auth/GoogleAuthSuccess';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public Pages
import TextbooksPage from './pages/TextbooksPage';
import ResultsPage from './pages/ResultsPage';

// New Components
import UniversityPortal from './components/universityPortal/UniversityPortal';
import EnhancedAIAssistant from './components/aiAssistant/EnhancedAIAssistant';
import EnhancedNews from './components/news/EnhancedNews';

const App = () => {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <AuthProvider>
                    <Router future={{
                        v7_startTransition: true,
                        v7_relativeSplatPath: true
                    }}>
                        <Routes>
                            <Route element={<Layout />}>
                                <Route path="/" element={<Home />} />
                                <Route path="/signin" element={<SignIn />} />
                                <Route path="/signup" element={<SignUp />} />
                                <Route path="/forgot-password" element={<ForgotPassword />} />
                                <Route path="/auth/google/success" element={<GoogleAuthSuccess />} />

                                {/* Public Feature Routes */}
                                <Route path="/textbooks" element={<TextbooksPage />} />
                                <Route path="/results" element={<ResultsPage />} />
                                <Route path="/university-portal/:universityId" element={<UniversityPortal />} />
                                <Route path="/news" element={<EnhancedNews />} />

                                {/* User Routes - Protected */}
                                <Route path="/user/*" element={
                                    <ProtectedRoute>
                                        <UserPanel />
                                    </ProtectedRoute>
                                } />

                                {/* Fallback */}
                                <Route path="*" element={<Navigate to="/" replace />} />
                            </Route>
                        </Routes>

                        {/* AI Assistant - Always Available */}
                        <EnhancedAIAssistant />
                    </Router>
                </AuthProvider>
            </LanguageProvider>
        </ThemeProvider>
    );
};

export default App;