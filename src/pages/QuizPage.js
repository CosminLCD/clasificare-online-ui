// src/pages/QuizPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import QuizService from '../services/quiz.service';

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
        return <div>Loading quiz...</div>;
    }

    if (error) {
        return <div style={{ color: 'red' }}>Error: {error}</div>;
    }

    return (
        <div>
            <h1>Taking Quiz #{id}</h1>
            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                {questions.map((question) => (
                    <div key={question.id} style={{ margin: '20px 0' }}>
                        <h3>{question.text}</h3>
                        {question.answers.map((answer) => (
                            <div key={answer.id}>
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
                ))}
                <button type="submit">Submit Quiz</button>
            </form>
        </div>
    );
};

export default QuizPage;