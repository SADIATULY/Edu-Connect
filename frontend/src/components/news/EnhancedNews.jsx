import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Bell,
    Calendar,
    ExternalLink,
    BookOpen,
    Award,
    GraduationCap,
    FileText,
    Filter,
    Star,
    TrendingUp
} from 'lucide-react';
import './EnhancedNews.css';

const categories = [
    { id: 'all', name: 'All News', icon: FileText },
    { id: 'results', name: 'Results', icon: Award },
    { id: 'admissions', name: 'Admissions', icon: GraduationCap },
    { id: 'scholarships', name: 'Scholarships', icon: Star },
    { id: 'board-notices', name: 'Board Notices', icon: Bell },
];

const externalLinks = [
    { name: 'Ministry of Education', url: 'https://moedu.gov.bd', icon: '🏛️' },
    { name: 'Education Board Bangladesh', url: 'https://educationboardresults.gov.bd', icon: '📋' },
    { name: 'NCTB - Textbook Board', url: 'https://nctb.gov.bd', icon: '📚' },
    { name: 'University Grants Commission', url: 'https://ugc.gov.bd', icon: '🎓' },
    { name: 'Dhaka University', url: 'https://du.ac.bd', icon: '🏛️' },
    { name: 'Rajshahi University', url: 'https://ru.ac.bd', icon: '🎓' },
];

// Mock news data - Replace with API call
const mockNews = [
    {
        id: 1,
        title: 'SSC Result 2024 Published - Check Your Result Now',
        description: 'The Secondary School Certificate (SSC) examination results for 2024 have been published. Students can check their results online through our platform.',
        category: 'results',
        date: '2024-05-15',
        isNew: true,
        isPriority: true,
        externalUrl: 'https://educationboardresults.gov.bd',
        image: null,
    },
    {
        id: 2,
        title: 'Dhaka University Admission Test 2024-25 - Application Started',
        description: 'University of Dhaka has started accepting applications for undergraduate admission test 2024-25. Last date to apply: June 30, 2024.',
        category: 'admissions',
        date: '2024-05-10',
        isNew: true,
        isPriority: true,
        externalUrl: 'https://admission.du.ac.bd',
        deadline: '2024-06-30',
    },
    {
        id: 3,
        title: 'Government Scholarship Program for Meritorious Students 2024',
        description: 'Ministry of Education announces scholarship program for students with GPA 5.00 in SSC and HSC. Apply before July 15, 2024.',
        category: 'scholarships',
        date: '2024-05-08',
        isNew: true,
        isPriority: false,
        externalUrl: 'https://moedu.gov.bd/scholarships',
        deadline: '2024-07-15',
    },
    {
        id: 4,
        title: 'HSC Examination 2024 Routine Published',
        description: 'Higher Secondary Certificate examination routine for 2024 has been published by all education boards. Exam starts from June 1, 2024.',
        category: 'board-notices',
        date: '2024-05-05',
        isNew: false,
        isPriority: false,
        externalUrl: 'https://educationboardresults.gov.bd',
    },
    {
        id: 5,
        title: 'Rajshahi University Engineering Admission Circular 2024',
        description: 'Rajshahi University announces admission circular for Engineering faculties. Online application open from May 20 to June 20, 2024.',
        category: 'admissions',
        date: '2024-05-03',
        isNew: false,
        isPriority: false,
        externalUrl: 'https://ru.ac.bd/admissions',
        deadline: '2024-06-20',
    },
    {
        id: 6,
        title: 'New NCTB Textbooks Available for Class 6-10',
        description: 'National Curriculum and Textbook Board releases new edition textbooks for classes 6 to 10. Download free PDFs from NCTB website.',
        category: 'board-notices',
        date: '2024-04-28',
        isNew: false,
        isPriority: false,
        externalUrl: 'https://nctb.gov.bd',
    },
    {
        id: 7,
        title: 'Japan-Bangladesh Friendship Scholarship 2024',
        description: 'Applications invited for Japan-Bangladesh Friendship Scholarship for undergraduate students. Full tuition waiver and monthly stipend included.',
        category: 'scholarships',
        date: '2024-04-25',
        isNew: false,
        isPriority: true,
        externalUrl: 'https://bd.emb-japan.go.jp',
        deadline: '2024-08-01',
    },
    {
        id: 8,
        title: 'JSC and JDC Result 2024 Publication Date Announced',
        description: 'The results of Junior School Certificate (JSC) and Junior Dakhil Certificate (JDC) examinations will be published on May 30, 2024.',
        category: 'results',
        date: '2024-04-20',
        isNew: false,
        isPriority: false,
        externalUrl: 'https://educationboardresults.gov.bd',
    },
];

const EnhancedNews = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [subscribedCategories, setSubscribedCategories] = useState([]);
    const [notifications, setNotifications] = useState(3);
    const [showNotificationPanel, setShowNotificationPanel] = useState(false);
    const [news, setNews] = useState([]);

    useEffect(() => {
        // Fetch news from API - using mock data for now
        setNews(mockNews);
    }, []);

    const filteredNews = activeCategory === 'all'
        ? news
        : news.filter(item => item.category === activeCategory);

    const toggleSubscription = (categoryId) => {
        setSubscribedCategories(prev =>
            prev.includes(categoryId)
                ? prev.filter(id => id !== categoryId)
                : [...prev, categoryId]
        );
    };

    const getTimeAgo = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        return `${Math.floor(diffDays / 30)} months ago`;
    };

    const getDaysUntilDeadline = (deadlineString) => {
        if (!deadlineString) return null;
        const deadline = new Date(deadlineString);
        const now = new Date();
        const diffTime = deadline - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    return (
        <div className="enhanced-news-container">
            {/* Header */}
            <div className="news-header">
                <div className="news-header-content">
                    <div className="news-header-left">
                        <h1 className="news-title">
                            <TrendingUp className="title-icon" />
                            Latest Educational News & Deadlines
                        </h1>
                        <p className="news-subtitle">
                            Stay updated with admission news, results, scholarships, and important notices
                        </p>
                    </div>
                    <div className="news-header-right">
                        <button
                            className="notification-button"
                            onClick={() => setShowNotificationPanel(!showNotificationPanel)}
                        >
                            <Bell className="notification-icon" />
                            {notifications > 0 && (
                                <span className="notification-badge">{notifications}</span>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Notification Panel */}
            {showNotificationPanel && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="notification-panel"
                >
                    <div className="notification-panel-header">
                        <h3 className="panel-title">Notifications</h3>
                        <button
                            className="clear-button"
                            onClick={() => setNotifications(0)}
                        >
                            Clear All
                        </button>
                    </div>
                    <div className="notification-list">
                        {news.filter(n => n.isNew && n.isPriority).slice(0, 3).map(item => (
                            <div key={item.id} className="notification-item">
                                <div className="notification-icon-wrapper">
                                    <Bell className="notif-icon" />
                                </div>
                                <div className="notification-content">
                                    <p className="notification-title">{item.title}</p>
                                    <p className="notification-time">{getTimeAgo(item.date)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* Category Filter Tabs */}
            <div className="category-tabs">
                <div className="tabs-wrapper">
                    {categories.map((category) => {
                        const Icon = category.icon;
                        const isActive = activeCategory === category.id;
                        const isSubscribed = subscribedCategories.includes(category.id);

                        return (
                            <button
                                key={category.id}
                                className={`category-tab ${isActive ? 'active' : ''}`}
                                onClick={() => setActiveCategory(category.id)}
                            >
                                <Icon className="tab-icon" />
                                <span className="tab-name">{category.name}</span>
                                {category.id !== 'all' && (
                                    <button
                                        className={`subscribe-button ${isSubscribed ? 'subscribed' : ''}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleSubscription(category.id);
                                        }}
                                        title={isSubscribed ? 'Unsubscribe' : 'Subscribe for notifications'}
                                    >
                                        {isSubscribed ? '🔔' : '🔕'}
                                    </button>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Main Content */}
            <div className="news-main-content">
                {/* News Grid */}
                <div className="news-grid">
                    {filteredNews.length === 0 ? (
                        <div className="no-news">
                            <Filter className="no-news-icon" />
                            <p>No news available in this category</p>
                        </div>
                    ) : (
                        filteredNews.map((item, index) => {
                            const daysUntilDeadline = getDaysUntilDeadline(item.deadline);

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className={`news-card ${item.isPriority ? 'priority' : ''}`}
                                >
                                    {item.isNew && (
                                        <span className="new-badge">NEW</span>
                                    )}
                                    {item.isPriority && (
                                        <span className="priority-badge">PRIORITY</span>
                                    )}

                                    <div className="news-card-header">
                                        <div className="category-badge">
                                            {categories.find(c => c.id === item.category)?.name}
                                        </div>
                                        <span className="news-date">
                                            <Calendar className="date-icon" />
                                            {getTimeAgo(item.date)}
                                        </span>
                                    </div>

                                    <h3 className="news-card-title">{item.title}</h3>
                                    <p className="news-card-description">{item.description}</p>

                                    {item.deadline && (
                                        <div className={`deadline-info ${daysUntilDeadline <= 7 ? 'urgent' : ''}`}>
                                            <Calendar className="deadline-icon" />
                                            <span>
                                                Deadline: {new Date(item.deadline).toLocaleDateString('en-BD', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </span>
                                            {daysUntilDeadline > 0 && (
                                                <span className="days-left">
                                                    ({daysUntilDeadline} {daysUntilDeadline === 1 ? 'day' : 'days'} left)
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    <a
                                        href={item.externalUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="read-more-button"
                                    >
                                        Read Full Article
                                        <ExternalLink className="external-icon" />
                                    </a>
                                </motion.div>
                            );
                        })
                    )}
                </div>

                {/* External Links Sidebar */}
                <div className="external-links-sidebar">
                    <div className="sidebar-card">
                        <h3 className="sidebar-title">
                            <BookOpen className="sidebar-icon" />
                            Quick Links
                        </h3>
                        <div className="external-links-list">
                            {externalLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="external-link-item"
                                >
                                    <span className="link-icon">{link.icon}</span>
                                    <span className="link-name">{link.name}</span>
                                    <ExternalLink className="link-arrow" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="sidebar-card urgent-deadlines">
                        <h3 className="sidebar-title">
                            <Bell className="sidebar-icon" />
                            Upcoming Deadlines
                        </h3>
                        <div className="deadline-list">
                            {news
                                .filter(n => n.deadline && getDaysUntilDeadline(n.deadline) > 0)
                                .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
                                .slice(0, 5)
                                .map(item => {
                                    const daysLeft = getDaysUntilDeadline(item.deadline);
                                    return (
                                        <div key={item.id} className={`deadline-item ${daysLeft <= 7 ? 'urgent' : ''}`}>
                                            <div className="deadline-item-header">
                                                <span className="deadline-category">
                                                    {categories.find(c => c.id === item.category)?.name}
                                                </span>
                                                <span className="deadline-days">
                                                    {daysLeft}d
                                                </span>
                                            </div>
                                            <p className="deadline-item-title">{item.title}</p>
                                            <p className="deadline-item-date">
                                                {new Date(item.deadline).toLocaleDateString('en-BD')}
                                            </p>
                                        </div>
                                    );
                                })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EnhancedNews;
