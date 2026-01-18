// src/pages/HomePage.js
import React, { useState, useEffect } from 'react'; // Păstrează importurile
import QuizService from '../services/quiz.service';
import QuizCard from '../components/QuizCard';
import './HomePage.css';

const HomePage = () => {
    // --- PARTEA CARE LIPSEA ---
    // Preluăm declararea stărilor și logica useEffect din prima ta versiune
    const [quizzes, setQuizzes] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        QuizService.getAllQuizzes().then(
            (response) => {
                setQuizzes(response.data);
            },
            (error) => {
                const resMessage =
                    (error.response && error.response.data && error.response.data.message) ||
                    error.message ||
                    error.toString();
                setError(resMessage);
            }
        );
    }, []);
    // --- SFÂRȘITUL PĂRȚII CARE LIPSEA ---


    // Acum urmează partea de afișare (JSX) din a doua versiune
    return (
        <div className="home-page">
            <div className="home-header">
                <h2>Available Quizzes</h2>
                <p>Choose a quiz to test your knowledge! 📚</p>
            </div>
            {error && <div className="error-message">{error}</div>}
            <div className="quiz-list">
                {quizzes.length > 0 ? (
                    quizzes.map((quiz) => (
                       <QuizCard key={quiz.id} quiz={quiz} />
                    ))
                ) : (
                    <div className="no-quizzes">
                        <div className="no-quizzes-icon">📝</div>
                        <p>No quizzes available at the moment.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HomePage;