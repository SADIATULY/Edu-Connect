import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// Get AI response for a user query
export const getAIResponse = async (query) => {
  try {
    const response = await axios.post(`${API_URL}/ai/query`, { query });
    return response.data;
  } catch (error) {
    console.error('Error getting AI response:', error);
    throw error;
  }
};

// Get AI suggestions for study
export const getStudySuggestions = async (subject, grade) => {
  try {
    const response = await axios.post(`${API_URL}/ai/suggestions`, { subject, grade });
    return response.data;
  } catch (error) {
    console.error('Error getting study suggestions:', error);
    throw error;
  }
};

// Get AI-powered content recommendations
export const getRecommendations = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}/ai/recommendations/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error getting recommendations:', error);
    throw error;
  }
};

// Analyze student performance
export const analyzePerformance = async (studentId) => {
  try {
    const response = await axios.get(`${API_URL}/ai/analyze/${studentId}`);
    return response.data;
  } catch (error) {
    console.error('Error analyzing performance:', error);
    throw error;
  }
};

export default {
  getAIResponse,
  getStudySuggestions,
  getRecommendations,
  analyzePerformance
};
