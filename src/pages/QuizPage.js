// src/pages/QuizPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import QuizService from '../services/quiz.service';
import './QuizPage.css';

const QuizPage = () => {
    const { id } = useParams();
    const [questions, setQuestions] = useState([]);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        QuizService.getQuizForPlay(id)
            .then(response => {
                setQuestions(response.data);
                setLoading(false);
            })
            .catch(error => {
                const resMessage =
                    (error.response && error.response.data && error.response.data.message) ||
                    error.message ||
                    error.toString();
                setError(resMessage);
                setLoading(false);
            });
    }, [id]); // Rulează din nou dacă ID-ul din URL se schimbă

    const handleAnswerSelect = (questionId, answerId) => {
        // Actualizăm starea cu răspunsul selectat
        setSelectedAnswers(prev => ({
            ...prev,
            [questionId]: answerId
        }));
    };

        const handleSubmit = () => {
        // 1. Transformă obiectul `selectedAnswers` în array-ul pe care îl așteaptă backend-ul
        const formattedAnswers = Object.entries(selectedAnswers).map(([questionId, answerId]) => ({
            questionId: parseInt(questionId), // Asigură-te că sunt numere
            answerId: parseInt(answerId)
        }));

        const submissionPayload = {
            answers: formattedAnswers
        };

        // 2. Apelează serviciul
        QuizService.submitQuiz(id, submissionPayload)
            .then(response => {
                // 3. Navighează la pagina de rezultate, pasând rezultatul ca stare
                navigate('/result', { state: { result: response.data } });
            })
            .catch(error => {
                // gestionează eroarea
                const resMessage =
                    (error.response && error.response.data && error.response.data.message) ||
                    error.message ||
                    error.toString();
                setError("Failed to submit quiz: " + resMessage);
            });
    };



    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading quiz...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-container">
                <div className="error-icon">⚠️</div>
                <div className="error-message">Error: {error}</div>
            </div>
        );
    }

    return (
        <div className="quiz-page">
            <div className="quiz-header">
                <h1>Quiz Time! 📝</h1>
            </div>
            <div className="quiz-container">
                <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                    {questions.map((question, index) => (
                        <div key={question.id} className="question-card">
                            <div className="question-number">Question {index + 1} of {questions.length}</div>
                            <h3 className="question-text">{question.text}</h3>
                            <div className="answers-list">
                                {question.answers.map((answer) => (
                                    <div 
                                        key={answer.id} 
                                        className={`answer-option ${selectedAnswers[question.id] === answer.id ? 'selected' : ''}`}
                                    >
                                        <input
                                            type="radio"
                                            id={`q${question.id}-a${answer.id}`}
                                            name={`question-${question.id}`}
                                            value={answer.id}
                                            onChange={() => handleAnswerSelect(question.id, answer.id)}
                                            checked={selectedAnswers[question.id] === answer.id}
                                        />
                                        <label htmlFor={`q${question.id}-a${answer.id}`}>{answer.text}</label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    <button type="submit" className="submit-button">Submit Quiz</button>
                </form>
            </div>
        </div>
    );
};

export default QuizPage;