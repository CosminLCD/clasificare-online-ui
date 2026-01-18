import React, { useState, useEffect } from 'react';
import QuizService from '../services/quiz.service';
import { Link } from 'react-router-dom';
import './AdminResultsPage.css';

const AdminResultsPage = () => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchResults();
    }, []);

    const fetchResults = () => {
        setLoading(true);
        QuizService.getAllResults()
            .then(response => {
                setResults(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Failed to fetch results", error);
                setLoading(false);
            });
    };

    const handleResetAllResults = () => {
        if (window.confirm('⚠️ Are you sure you want to delete ALL student results? This action cannot be undone!')) {
            QuizService.deleteAllResults()
                .then(() => {
                    alert('All results have been deleted successfully!');
                    fetchResults(); // Refresh the list
                })
                .catch(error => {
                    console.error("Failed to delete results", error);
                    alert('Failed to delete results. Please try again.');
                });
        }
    };

    if (loading) return <div className="loading-message">Loading results...</div>;

    const getClassificationClass = (classification) => {
        if (!classification) return '';
        const lower = classification.toLowerCase();
        if (lower.includes('excellent') || lower.includes('excelent')) return 'classification-excellent';
        if (lower.includes('good') || lower.includes('bun')) return 'classification-good';
        if (lower.includes('average') || lower.includes('mediu')) return 'classification-average';
        return 'classification-poor';
    };

    return (
        <div className="admin-results">
            <div className="results-header">
                <Link to="/admin" className="back-link">← Back to Dashboard</Link>
                <h1>User Results</h1>
                {results.length > 0 && (
                    <button onClick={handleResetAllResults} className="reset-all-button">
                        🗑️ Reset All Results
                    </button>
                )}
            </div>

            <div className="results-table-container">
                <table className="results-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>User</th>
                            <th>Quiz Title</th>
                            <th>Score</th>
                            <th>Classification</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.length > 0 ? (
                            results.map(result => (
                                <tr key={result.id}>
                                    <td>{result.id}</td>
                                    <td>{result.username}</td>
                                    <td>{result.quizTitle}</td>
                                    <td className="score-cell">{Number(result.score).toFixed(2)}%</td>
                                    <td>
                                        <span className={`classification-cell ${getClassificationClass(result.classification)}`}>
                                            {result.classification}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="no-results">
                                    <div className="no-results-icon">📊</div>
                                    <div className="no-results-text">No results found</div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminResultsPage;