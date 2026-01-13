import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import QuizService from '../services/quiz.service';

const ManageQuizPage = () => {
    const { quizId } = useParams();
    const [quiz, setQuiz] = useState(null); // Inițial null, ceea ce e ok
    const [loading, setLoading] = useState(true);

    // ... (stările pentru formular rămân la fel)
    const [questionText, setQuestionText] = useState('');
    const [answers, setAnswers] = useState([{ text: '', isCorrect: true }, { text: '', isCorrect: false }]);

    useEffect(() => {
        QuizService.getQuizById(quizId)
            .then(response => {
                setQuiz(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Failed to fetch quiz details:", error);
                setLoading(false);
            });
    }, [quizId]);

    // ... (funcțiile handle... rămân la fel)
    // ...

    // --- AICI SUNT MODIFICĂRILE IMPORTANTE ---

    // 1. Afișează un mesaj de încărcare cât timp datele vin
    if (loading) {
        return <p>Loading quiz details...</p>;
    }

    // 2. Afișează un mesaj de eroare dacă quiz-ul nu a fost găsit sau a apărut o eroare
    if (!quiz) {
        return (
            <div>
                <p>Quiz not found or failed to load.</p>
                <Link to="/admin">&larr; Back to Dashboard</Link>
            </div>
        );
    }
    
    // 3. Doar dacă am trecut de verificările de mai sus, afișăm conținutul
    return (
        <div>
            <Link to="/admin">&larr; Back to Dashboard</Link>
            
            <h2>Manage Quiz: {quiz.title}</h2>

            <h3>Existing Questions ({(quiz.questions && quiz.questions.length) || 0})</h3>
            <ul>
                {quiz.questions && quiz.questions.length > 0 ? (
                    quiz.questions.map(q => <li key={q.id}>{q.text}</li>)
                ) : (
                    <li>No questions added yet.</li>
                )}
            </ul>

            <hr />
            
            {/* Formularul rămâne la fel */}
            <form /* ... */ >
                {/* ... */}
            </form>
        </div>
    );
};

export default ManageQuizPage;