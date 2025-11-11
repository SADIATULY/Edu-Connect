// server/src/controllers/newsController.js

const News = require('../models/News');

// Create a new news article
exports.createNews = async (req, res) => {
    try {
        const newsData = req.body;
        const newsArticle = new News(newsData);
        await newsArticle.save();
        res.status(201).json({ message: 'News article created successfully', newsArticle });
    } catch (error) {
        res.status(500).json({ message: 'Error creating news article', error });
    }
};

// Get all news articles
exports.getAllNews = async (req, res) => {
    try {
        const newsArticles = await News.find();
        res.status(200).json(newsArticles);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching news articles', error });
    }
};

// Get a single news article by ID
exports.getNewsById = async (req, res) => {
    try {
        const newsArticle = await News.findById(req.params.id);
        if (!newsArticle) {
            return res.status(404).json({ message: 'News article not found' });
        }
        res.status(200).json(newsArticle);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching news article', error });
    }
};

// Update a news article by ID
exports.updateNews = async (req, res) => {
    try {
        const newsArticle = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!newsArticle) {
            return res.status(404).json({ message: 'News article not found' });
        }
        res.status(200).json({ message: 'News article updated successfully', newsArticle });
    } catch (error) {
        res.status(500).json({ message: 'Error updating news article', error });
    }
};

// Delete a news article by ID
exports.deleteNews = async (req, res) => {
    try {
        const newsArticle = await News.findByIdAndDelete(req.params.id);
        if (!newsArticle) {
            return res.status(404).json({ message: 'News article not found' });
        }
        res.status(200).json({ message: 'News article deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting news article', error });
    }
};