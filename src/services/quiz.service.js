// src/services/quiz.service.js
import axios from 'axios';
import authHeader from './auth-header';

const API_URL = 'http://localhost:8080/api/quizzes';

const getAllQuizzes = () => {
    return axios.get(API_URL, { headers: authHeader() });
};

// FUNCȚIA NOUĂ
const getQuizForPlay = (quizId) => {
    return axios.get(API_URL + `/${quizId}/play`, { headers: authHeader() });
};

// Vom adăuga submitQuiz mai târziu
// src/services/quiz.service.js
// ... importuri și funcții existente

// FUNCȚIA NOUĂ
const submitQuiz = (quizId, submissionPayload) => {
    return axios.post(API_URL + `/${quizId}/submit`, submissionPayload, { headers: authHeader() });
};

const QuizService = {
    getAllQuizzes,
    getQuizForPlay,
    submitQuiz, // Adaugă la export
};

export default QuizService;