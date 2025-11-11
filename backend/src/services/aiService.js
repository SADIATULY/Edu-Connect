// server/src/services/aiService.js

const axios = require('axios');

class AIService {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.example.com/ai'; // Replace with actual AI service URL
    }

    async getHomeworkHelp(question) {
        try {
            const response = await axios.post(`${this.baseUrl}/homework-help`, {
                question: question
            }, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });
            return response.data;
        } catch (error) {
            throw new Error('Error fetching homework help: ' + error.message);
        }
    }

    async getStudyMaterials(topic) {
        try {
            const response = await axios.get(`${this.baseUrl}/study-materials`, {
                params: { topic: topic },
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });
            return response.data;
        } catch (error) {
            throw new Error('Error fetching study materials: ' + error.message);
        }
    }

    async getPracticeQuestions(subject) {
        try {
            const response = await axios.get(`${this.baseUrl}/practice-questions`, {
                params: { subject: subject },
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });
            return response.data;
        } catch (error) {
            throw new Error('Error fetching practice questions: ' + error.message);
        }
    }
}

module.exports = new AIService(process.env.AI_API_KEY);