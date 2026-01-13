// src/components/QuizCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import './QuizCard.css'; // Vom crea acest fișier

const QuizCard = ({ quiz }) => {
    return (
        <div className="quiz-card" key={quiz.id}>
            <h3>{quiz.title}</h3>
            <p>{quiz.description}</p>
            <Link to={`/quiz/${quiz.id}`} className="start-button">
                Start Quiz
            </Link>
        </div>
    );
};

export default QuizCard;