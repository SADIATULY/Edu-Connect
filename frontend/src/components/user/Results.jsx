import { useEffect, useState } from 'react';
import { userService } from '../../services/userService';
import './Results.css';

const Results = () => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await userService.getUserResults();
                setResults(data);
            } catch (err) {
                console.error('Error fetching results:', err);
                setError(err.message || 'Failed to fetch results. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, []);

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Loading your results...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error">
                <h3>Error Loading Results</h3>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="results-container">
            <h2>SSC/HSC Academic Results</h2>
            {results.length === 0 ? (
                <div className="no-results">
                    <p>No results available yet.</p>
                    <p>Please check back later or contact administration.</p>
                </div>
            ) : (
                <div className="results-table-wrapper">
                    <table className="results-table">
                        <thead>
                            <tr>
                                <th>Subject</th>
                                <th>Score</th>
                                <th>Semester</th>
                                <th>Year</th>
                                <th>Grade</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map((result, index) => {
                                // Calculate grade based on score
                                const getGrade = (score) => {
                                    if (score >= 80) return 'A+';
                                    if (score >= 70) return 'A';
                                    if (score >= 60) return 'A-';
                                    if (score >= 50) return 'B';
                                    if (score >= 40) return 'C';
                                    if (score >= 33) return 'D';
                                    return 'F';
                                };

                                return (
                                    <tr key={result._id || index}>
                                        <td>{result.subject}</td>
                                        <td>{result.score}</td>
                                        <td>{result.semester}</td>
                                        <td>{result.year}</td>
                                        <td className={`grade grade-${getGrade(result.score)}`}>
                                            {getGrade(result.score)}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Results;
