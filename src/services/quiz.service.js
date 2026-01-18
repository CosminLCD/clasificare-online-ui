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
    return axios.post(API_URL, quizData, { headers: authHeader() })
        .catch(error => {
            console.error('Create Quiz Error:', error.response?.data || error.message);
            throw error;
        });
};

const deleteQuiz = (quizId) => {
    return axios.delete(API_URL + '/' + quizId, { headers: authHeader() });
};

const getQuizById = (quizId) => {
    return axios.get(API_URL + '/' + quizId, { headers: authHeader() });
};

const addQuestionToQuiz = (quizId, questionData) => {
    return axios.post(API_URL + `/${quizId}/questions`, questionData, { headers: authHeader() });
};
const updateQuestion = (questionId, questionData) => {
    return axios.put(`http://localhost:8080/api/quizzes/questions/${questionId}`, questionData, { headers: authHeader() });
};

const deleteQuestion = (questionId) => {
    return axios.delete(`http://localhost:8080/api/quizzes/questions/${questionId}`, { headers: authHeader() });
};
const getAllResults = () => {
    return axios.get(API_URL + '/results', { headers: authHeader() });
};

const deleteAllResults = () => {
    return axios.delete(API_URL + '/results', { headers: authHeader() });
};

const QuizService = {
    // ...
    createQuiz,
    deleteQuiz,
    getAllQuizzes,
    getQuizForPlay,
    submitQuiz, //
    getQuizById,
    addQuestionToQuiz,
    updateQuestion,
    deleteQuestion,
    getAllResults,
    deleteAllResults
};
export default QuizService;