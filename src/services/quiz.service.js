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


const createQuiz = (quizData) => {
    return axios.post(API_URL, quizData, { headers: authHeader() });
};

const deleteQuiz = (quizId) => {
    return axios.delete(API_URL + quizId, { headers: authHeader() });
};

const getQuizById = (quizId) => {
    return axios.get(API_URL + quizId, { headers: authHeader() });
};

const addQuestionToQuiz = (quizId, questionData) => {
    return axios.post(API_URL + `${quizId}/questions`, questionData, { headers: authHeader() });
};

const QuizService = {
    // ...
    createQuiz,
    deleteQuiz,
    getAllQuizzes,
    getQuizForPlay,
    submitQuiz, //
    getQuizById,
    addQuestionToQuiz
};
export default QuizService;