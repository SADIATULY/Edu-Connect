import React from 'react';
import { useState } from 'react';
import { getAIResponse } from '../../services/aiService'; // Assuming this service handles AI interactions

const AIAssistant = () => {
    const [query, setQuery] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResponse('');

        try {
            const aiResponse = await getAIResponse(query);
            setResponse(aiResponse);
        } catch (error) {
            setResponse('Error fetching response from AI. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ai-assistant">
            <h2>AI Learning Assistant</h2>
            <form onSubmit={handleSubmit}>
                <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask your question here..."
                    rows="4"
                    required
                />
                <button type="submit" disabled={loading}>
                    {loading ? 'Loading...' : 'Ask AI'}
                </button>
            </form>
            {response && (
                <div className="ai-response">
                    <h3>Response:</h3>
                    <p>{response}</p>
                </div>
            )}
        </div>
    );
};

export default AIAssistant;