// src/pages/ResultPage.js
import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const ResultPage = () => {
    const location = useLocation();
    const { result } = location.state || {}; // Preluăm rezultatul pasat prin navigație

    if (!result) {
        return (
            <div>
                <h2>No result found.</h2>
                <Link to="/">Go back to Home</Link>
            </div>
        );
    }

    return (
        <div>
            <h1>Quiz Result</h1>
            <h2>Your Score: {result.score.toFixed(2)}%</h2>
            <h3>Classification: {result.classification}</h3>
            <Link to="/">
                <button>Back to Quizzes</button>
            </Link>
        </div>
    );
};

export default ResultPage;