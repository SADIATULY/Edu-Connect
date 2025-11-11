import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import '../../styles/components/user-dashboard.css';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [files, setFiles] = useState([]);
    const [classmates, setClassmates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [storageUsed] = useState(150);
    const storageTotal = 500;

    useEffect(() => {
        fetchDashboardData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchDashboardData = async () => {
        try {
            setFiles([
                {
                    id: 1,
                    name: 'Mathematics Chapter 5 Notes.pdf',
                    size: '2.5 MB',
                    uploadedAt: '2 hours ago',
                    privacy: 'Private',
                    aiAnalyzed: true,
                    type: 'pdf'
                },
                {
                    id: 2,
                    name: 'Physics Formulas.jpg',
                    size: '1.2 MB',
                    uploadedAt: '1 day ago',
                    privacy: 'Friends Only',
                    aiAnalyzed: false,
                    type: 'image'
                },
                {
                    id: 3,
                    name: 'English Essay Collection.docx',
                    size: '856 KB',
                    uploadedAt: '3 days ago',
                    privacy: 'Public Community',
                    aiAnalyzed: true,
                    type: 'doc'
                }
            ]);

            setClassmates([
                { id: 1, name: 'তানভীর হাসান', institution: 'Notre Dame College', online: true },
                { id: 2, name: 'সানা আক্তার', institution: 'Viqarunnisa Noon School', online: true },
                { id: 3, name: 'রাকিবুল ইসলাম', institution: 'Chittagong College', online: false }
            ]);

            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    };

    const quickAccessCards = [
        { icon: '📚', title: 'Digital Textbooks', subtitle: 'Access PDF Books', color: '#0D6EFD', link: '/user/textbooks' },
        { icon: '✅', title: 'Check Results', subtitle: 'Get Marks, Results', color: '#198754', link: '/user/results' },
        { icon: '🎓', title: 'Apply to Universities', subtitle: 'Online Admissions', color: '#9333EA', link: '/user/admissions' },
        { icon: '�', title: 'My Applications', subtitle: 'Track Application Status', color: '#14B8A6', link: '/user/my-applications' },
        { icon: '�💬', title: 'AI Assistant', subtitle: 'Get homework help', color: '#EC4899', link: '/user/ai-assistant' },
        { icon: '🔥', title: 'Education News', subtitle: 'Latest Updates', color: '#F97316', link: '/user/news' },
        { icon: '👥', title: 'Study Groups', subtitle: 'Connect with peers', color: '#6366F1', link: '/user/study-groups' }
    ];

    const getFileIcon = (type) => {
        switch (type) {
            case 'pdf': return '📄';
            case 'image': return '🖼️';
            case 'doc': return '📝';
            default: return '📎';
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // File upload logic here
        }
    };

    const handleLogout = async () => {
        if (window.confirm('Are you sure you want to sign out?')) {
            try {
                await logout();
                navigate('/');
            } catch (error) {
                console.error('Logout failed:', error);
            }
        }
    };

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="spinner"></div>
                <p>Loading your dashboard...</p>
            </div>
        );
    }

    return (
        <div className="user-dashboard">
            <div className="dashboard-header">
                <div className="header-content">
                    <div className="welcome-text">
                        <h1>Welcome back, {user?.fullName || user?.name || 'রাহিম আহমেদ'}! 👋</h1>
                        <p>Here&apos;s what&apos;s happening with your learning journey today</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-layout">
                <aside className="dashboard-sidebar">
                    <div className="profile-card">
                        <div className="profile-header">
                            <img src={user?.avatar || '/assets/images/default-avatar.png'} alt="Profile" className="profile-avatar" />
                            <h3>{user?.fullName || user?.name || 'রাহিম আহমেদ'}</h3>
                        </div>
                        <div className="profile-details">
                            <div className="detail-row">
                                <span className="detail-label">Student ID:</span>
                                <span className="detail-value">{user?.studentId || 'STD-2024-001'}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Class:</span>
                                <span className="detail-value">{user?.grade || 'Class 10'}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Institution:</span>
                                <span className="detail-value">{user?.institution || 'Dhaka College'}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Email:</span>
                                <span className="detail-value">{user?.email || 'student@example.com'}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Phone:</span>
                                <span className="detail-value">{user?.phone || '+880 1XXX-XXXXXX'}</span>
                            </div>
                        </div>
                        <div className="profile-actions">
                            <Link to="/user/profile" className="btn-edit-profile">Edit Profile</Link>
                            <button onClick={handleLogout} className="btn-logout-sidebar">
                                🚪 Sign Out
                            </button>
                        </div>
                    </div>

                    <div className="storage-widget">
                        <div className="storage-header">
                            <span>☁️</span>
                            <h4>Cloud Storage</h4>
                        </div>
                        <div className="storage-progress">
                            <div className="progress-bar">
                                <div className="progress-fill" style={{ width: `${(storageUsed / storageTotal) * 100}%` }}></div>
                            </div>
                            <p className="storage-text">{storageUsed} MB / {storageTotal} MB used</p>
                        </div>
                        <div className="storage-upload">
                            <input type="file" id="fileUpload" onChange={handleFileUpload} style={{ display: 'none' }} />
                            <label htmlFor="fileUpload" className="upload-zone">
                                <span>📤</span>
                                <p>Drop files to upload</p>
                            </label>
                        </div>
                    </div>

                    <div className="classmates-widget">
                        <h4>👥 Classmates</h4>
                        <div className="classmates-list">
                            {classmates.map((classmate) => (
                                <div key={classmate.id} className="classmate-item">
                                    <div className="classmate-avatar">
                                        <img src={`/assets/images/avatar-${classmate.id}.png`} alt={classmate.name} onError={(e) => { e.target.src = '/assets/images/default-avatar.png'; }} />
                                        <span className={`status-dot ${classmate.online ? 'online' : 'offline'}`}></span>
                                    </div>
                                    <div className="classmate-info">
                                        <p className="classmate-name">{classmate.name}</p>
                                        <p className="classmate-institution">{classmate.institution}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                <main className="dashboard-main">
                    <section className="quick-access-section">
                        <h2 className="section-title">Quick Access</h2>
                        <div className="quick-access-grid">
                            {quickAccessCards.map((card, index) => (
                                <Link to={card.link} key={index} className="quick-access-card" style={{ borderLeftColor: card.color }}>
                                    <div className="card-icon" style={{ background: `${card.color}15` }}>
                                        <span style={{ fontSize: '32px' }}>{card.icon}</span>
                                    </div>
                                    <div className="card-content">
                                        <h3>{card.title}</h3>
                                        <p>{card.subtitle}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    <section className="my-files-section">
                        <div className="section-header">
                            <h2 className="section-title">📁 My Files</h2>
                            <button className="btn-add-file">+ Add New File</button>
                        </div>
                        <div className="files-list">
                            {files.map((file) => (
                                <div key={file.id} className="file-card">
                                    <div className="file-icon"><span>{getFileIcon(file.type)}</span></div>
                                    <div className="file-info">
                                        <h4>{file.name}</h4>
                                        <div className="file-meta">
                                            <span>{file.size}</span>
                                            <span>•</span>
                                            <span>{file.uploadedAt}</span>
                                        </div>
                                        <div className="file-tags">
                                            <span className={`privacy-tag ${file.privacy.toLowerCase().replace(' ', '-')}`}>{file.privacy}</span>
                                            {file.aiAnalyzed && <span className="ai-badge">✨ AI Analyzed</span>}
                                        </div>
                                    </div>
                                    <div className="file-actions">
                                        <button className="btn-action" title="View">👁️</button>
                                        <button className="btn-action" title="Download">⬇️</button>
                                        <button className="btn-action" title="Share">🔗</button>
                                        <button className="btn-action" title="Delete">🗑️</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
