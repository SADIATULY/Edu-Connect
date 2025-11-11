import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './news.css';

const News = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const response = await axios.get('/api/news');
                setNews(response.data);
            } catch (err) {
                setError('Failed to fetch news. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

    if (loading) {
        return <div className="loading">Loading news...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div className="news-container">
            <h2>Latest Educational News</h2>
            <div className="news-list">
                {news.map((item) => (
                    <div key={item.id} className="news-item">
                        <h3 className="news-title">{item.title}</h3>
                        <p className="news-date">{new Date(item.date).toLocaleDateString()}</p>
                        <p className="news-description">{item.description}</p>
                        <a href={item.link} className="news-link">Read more</a>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default News;