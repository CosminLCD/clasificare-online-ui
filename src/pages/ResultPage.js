// In ResultPage.js
import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import './ResultPage.css';

const ResultPage = () => {
    const location = useLocation();
    const result = location.state?.result; // Extrage 'result' din starea de navigare

    // <-- ADAUGĂ ACEASTĂ LINIE PENTRU DEBUGGING
    console.log("Data primită în pagina de rezultate:", location.state); 

    // Funcție pentru a detecta tipul de evaluare pe baza formatului clasificării
    const detectEvaluationType = (classification) => {
        if (!classification) return 'PUNCTAJ';
        
        const classStr = String(classification).trim();
        
        // Verifică dacă conține %
        if (classStr.includes('%')) return 'PUNCTAJ';
        
        // Verifică dacă este un număr între 1-10 (NOTE)
        const num = parseFloat(classStr);
        if (!isNaN(num) && num >= 1 && num <= 10) return 'NOTE';
        
        // Altfel, e CATEGORII (Expert, Intermediar, Începător etc.)
        return 'CATEGORII';
    };

    const getClassificationClass = (classification, evaluationType) => {
        if (!classification) return 'classification-average';
        
        // Pentru NOTE
        if (evaluationType === 'NOTE') {
            const nota = parseFloat(classification);
            if (nota >= 9) return 'classification-excellent';
            if (nota >= 7) return 'classification-good';
            if (nota >= 5) return 'classification-average';
            return 'classification-poor';
        }
        
        // Pentru CATEGORII
        if (evaluationType === 'CATEGORII') {
            const lower = classification.toLowerCase();
            if (lower.includes('expert')) return 'classification-excellent';
            if (lower.includes('intermediar')) return 'classification-good';
            return 'classification-average';
        }
        
        // Pentru PUNCTAJ - nu se folosește, dar păstrăm pentru compatibilitate
        return 'classification-average';
    };

    const getResultIcon = (score) => {
        if (score >= 90) return '🏆';
        if (score >= 70) return '🎉';
        if (score >= 50) return '👍';
        return '📚';
    };

    // Funcție pentru a determina ce să afișeze în funcție de tipul de evaluare
    const getResultLabel = (evaluationType) => {
        switch(evaluationType) {
            case 'PUNCTAJ':
                return 'Your Score';
            case 'NOTE':
                return 'Your Grade';
            case 'CATEGORII':
                return 'Your Level';
            default:
                return 'Your Result';
        }
    };

    // Dacă 'result' nu există, afișează un mesaj de eroare sau încărcare
    if (!result) {
        return (
            <div className="result-page">
                <div className="result-card result-unavailable">
                    <div className="error-icon">❌</div>
                    <h1>Rezultat Indisponibil</h1>
                    <p>Nu s-au putut încărca rezultatele. Încearcă din nou.</p>
                    <Link to="/home" className="back-button">Înapoi la Quizuri</Link>
                </div>
            </div>
        );
    }

    // Detectăm automat tipul de evaluare
    const evaluationType = detectEvaluationType(result.classification);

    // Codul tău existent pentru afișare
    return (
        <div className="result-page">
            <div className="result-card">
                <div className="result-icon">{getResultIcon(result.score)}</div>
                <h1>Quiz Result</h1>
                
                <div className="result-details">
                    {evaluationType === 'PUNCTAJ' ? (
                        // Pentru PUNCTAJ - arătăm scorul procentual
                        <>
                            <div className="result-row">
                                <span className="result-label">Your Score:</span>
                                <span className="result-value score-value">{result.score?.toFixed(2)}%</span>
                            </div>
                            <div className="result-row">
                                <span className="result-label">Classification:</span>
                                <span className="classification-badge classification-good">
                                    {result.classification}
                                </span>
                            </div>
                        </>
                    ) : (
                        // Pentru NOTE și CATEGORII - arătăm doar clasificarea
                        <div className="result-row">
                            <span className="result-label">{getResultLabel(evaluationType)}:</span>
                            <span className={`classification-badge ${getClassificationClass(result.classification, evaluationType)}`}>
                                {result.classification}
                            </span>
                        </div>
                    )}
                </div>
                
                <Link to="/home" className="back-button">Back to Quizzes</Link>
            </div>
        </div>
    );
};

export default ResultPage;