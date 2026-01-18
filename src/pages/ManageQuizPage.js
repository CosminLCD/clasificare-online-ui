import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import QuizService from '../services/quiz.service';
import './ManageQuizPage.css';

const ManageQuizPage = () => {
    const { quizId } = useParams();
    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);

    // --- State pentru Formular ---
    const [editingQuestionId, setEditingQuestionId] = useState(null); // ID-ul întrebării pe care o edităm (null = mod creare)
    const [questionText, setQuestionText] = useState('');
    const [answers, setAnswers] = useState([
        { text: '', isCorrect: true }, 
        { text: '', isCorrect: false }
    ]);

    const fetchQuizDetails = () => {
        QuizService.getQuizById(quizId)
            .then(response => {
                setQuiz(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Failed to fetch quiz details:", error);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchQuizDetails();
    }, [quizId]);

    // --- Funcții Formular (Text, Radio, Add/Remove Answer) ---
    // Acestea rămân la fel ca înainte, doar că acum servesc și pentru editare
    
    const handleAnswerTextChange = (index, newText) => {
        const newAnswers = [...answers];
        newAnswers[index].text = newText;
        setAnswers(newAnswers);
    };

    const handleCorrectAnswerSelect = (indexToSetAsCorrect) => {
        const newAnswers = answers.map((answer, index) => ({
            ...answer,
            isCorrect: index === indexToSetAsCorrect
        }));
        setAnswers(newAnswers);
    };

    const addAnswer = () => {
        setAnswers([...answers, { text: '', isCorrect: false }]);
    };

    const removeAnswer = (index) => {
        if (answers.length > 2) {
            const wasCorrect = answers[index].isCorrect;
            const filteredAnswers = answers.filter((_, i) => i !== index);
            if (wasCorrect) filteredAnswers[0].isCorrect = true;
            setAnswers(filteredAnswers);
        } else {
            alert('A question must have at least 2 answers.');
        }
    };

    // --- Funcții Noi pentru Editare ---

    // 1. Când apeși pe butonul "Edit" de lângă o întrebare existentă
    const startEditing = (question) => {
        setEditingQuestionId(question.id);
        setQuestionText(question.text);
        
        // Mapăm răspunsurile existente la formatul formularului
        // Backend-ul returnează answers cu id, text, correct(boolean)
        const formattedAnswers = question.answers.map(a => ({
            text: a.text,
            isCorrect: a.correct // Atenție: verifică dacă DTO-ul de citire returnează 'correct' sau 'isCorrect'.
                                 // QuizDetailDto din backend folosește AnswerDetailDto care are 'isCorrect' (dacă ai pus @Data)
                                 // Dar uneori JSON-ul vine ca 'correct' dacă nu ai pus @JsonProperty acolo.
                                 // Verifică în consolă obiectul 'quiz' dacă nu se bifează corect.
        }));
        setAnswers(formattedAnswers);
        
        // Scroll la formular (opțional)
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    };

    // 2. Anulare editare
    const cancelEditing = () => {
        setEditingQuestionId(null);
        setQuestionText('');
        setAnswers([{ text: '', isCorrect: true }, { text: '', isCorrect: false }]);
    };

    // 3. Ștergere întrebare
    const handleDeleteQuestion = (questionId) => {
        if (window.confirm("Are you sure you want to delete this question?")) {
            QuizService.deleteQuestion(questionId)
                .then(() => {
                    fetchQuizDetails();
                })
                .catch(err => alert("Error deleting question"));
        }
    };

    // --- Submit Formular ---
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!questionText.trim() || answers.some(a => !a.text.trim())) {
            alert('Please fill in all fields.');
            return;
        }

        const questionData = {
            text: questionText,
            answers: answers
        };

        if (editingQuestionId) {
            // --- MOD ACTUALIZARE ---
            QuizService.updateQuestion(editingQuestionId, questionData)
                .then(() => {
                    alert('Question updated successfully!');
                    cancelEditing(); // Resetăm formularul
                    fetchQuizDetails();
                })
                .catch(error => alert('Failed to update question.'));
        } else {
            // --- MOD CREARE ---
            QuizService.addQuestionToQuiz(quizId, questionData)
                .then(() => {
                    alert('Question added successfully!');
                    cancelEditing(); // Resetăm formularul
                    fetchQuizDetails();
                })
                .catch(error => alert('Failed to add question.'));
        }
    };

    if (loading) return <p className="loading-message">Loading...</p>;
    if (!quiz) return <p className="error-message">Quiz not found.</p>;

    return (
        <div className="manage-quiz-page">
            <div className="page-header">
                <Link to="/admin" className="back-link">&larr; Back to Dashboard</Link>
                <h2 className="page-title">Manage Quiz: {quiz.title}</h2>
            </div>

            {/* LISTA DE ÎNTREBĂRI */}
            <section className="existing-questions-section">
                <h3 className="section-title">Existing Questions</h3>
                <div className="questions-list">
                    {quiz.questions && quiz.questions.length > 0 ? (
                        quiz.questions.map(q => (
                            <div key={q.id} className={`question-item ${editingQuestionId === q.id ? 'editing' : ''}`}>
                                <div className="question-item-header">
                                    <div className="question-content">
                                        <p className="question-text-display">{q.text}</p>
                                        <ul className="answers-display">
                                            {q.answers.map(a => (
                                                <li key={a.id} className={a.correct ? 'correct-answer' : ''}>
                                                    {a.text} {a.correct ? '✓' : ''}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="question-actions">
                                        <button 
                                            onClick={() => startEditing(q)}
                                            className="edit-button"
                                        >
                                            Edit
                                        </button>
                                        <button 
                                            onClick={() => handleDeleteQuestion(q.id)}
                                            className="delete-button"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="no-questions">No questions added yet.</p>
                    )}
                </div>
            </section>

            <hr className="section-divider" />

            {/* FORMULAR DINAMIC (ADD sau EDIT) */}
            <section className={`question-form-section ${editingQuestionId ? 'edit-mode' : ''}`}>
                <h3 className={`form-title ${editingQuestionId ? 'edit-mode-title' : ''}`}>
                    {editingQuestionId ? 'Edit Question' : 'Add New Question'}
                </h3>
                
                <form onSubmit={handleSubmit} className="question-form">
                    <div className="form-group">
                        <label className="form-label">Question Text:</label>
                        <input 
                            type="text" 
                            value={questionText} 
                            onChange={e => setQuestionText(e.target.value)}
                            required
                            className="form-input"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Answers:</label>
                        <div className="answers-section">
                            {answers.map((answer, index) => (
                                <div key={index} className="answer-item">
                                    <input 
                                        type="radio" 
                                        name="correctAnswer"
                                        checked={answer.isCorrect}
                                        onChange={() => handleCorrectAnswerSelect(index)}
                                        className="answer-radio"
                                    />
                                    <input 
                                        type="text" 
                                        value={answer.text}
                                        onChange={e => handleAnswerTextChange(index, e.target.value)}
                                        placeholder={`Answer ${index + 1}`}
                                        required
                                        className="answer-input"
                                    />
                                    {answers.length > 2 && (
                                        <button 
                                            type="button" 
                                            onClick={() => removeAnswer(index)}
                                            className="remove-answer-button"
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>
                            ))}
                            <button 
                                type="button" 
                                onClick={addAnswer}
                                className="add-answer-button"
                            >
                                + Add Answer
                            </button>
                        </div>
                    </div>

                    <div className="form-actions">
                        <button 
                            type="submit"
                            className={`submit-button ${editingQuestionId ? 'edit-mode-button' : ''}`}
                        >
                            {editingQuestionId ? 'Update Question' : 'Add Question'}
                        </button>
                        
                        {editingQuestionId && (
                            <button 
                                type="button" 
                                onClick={cancelEditing}
                                className="cancel-button"
                            >
                                Cancel Edit
                            </button>
                        )}
                    </div>
                </form>
            </section>
        </div>
    );
};

export default ManageQuizPage;