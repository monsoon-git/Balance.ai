import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { motion as Motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageTransition from '../components/ui/PageTransition';

const questions = [
    {
        id: 'dietPref',
        question: "What is your dietary preference?",
        options: [
            { label: "Vegetarian", value: "Vegetarian" },
            { label: "Vegan", value: "Vegan" },
            { label: "Non-Vegetarian", value: "Non-Vegetarian" },
            { label: "Eggetarian", value: "Eggetarian" }
        ]
    },
    {
        id: 'fitnessGoal',
        question: "What is your primary fitness goal?",
        options: [
            { label: "Lose Weight", value: "Lose Weight" },
            { label: "Build Muscle", value: "Build Muscle" },
            { label: "Stay Fit / Maintenance", value: "Maintenance" },
            { label: "Improve Flexibility", value: "Flexibility" }
        ]
    },
    {
        id: 'stress',
        question: "How stressed have you felt lately?",
        options: [
            { label: "Not at all", value: 10 },
            { label: "A little bit", value: 7 },
            { label: "Quite stressed", value: 4 },
            { label: "Overwhelmed", value: 1 }
        ]
    },
    {
        id: 'sleep',
        question: "How would you rate your sleep quality?",
        options: [
            { label: "Deep & Restful", value: 10 },
            { label: "Okay, but could be better", value: 6 },
            { label: "I wake up tired", value: 3 },
            { label: "Insomnia struggles", value: 1 }
        ]
    },
    {
        id: 'screen',
        question: "How do you feel about your screen time?",
        options: [
            { label: "In control", value: 10 },
            { label: "Slightly too much", value: 6 },
            { label: "Distracting me often", value: 3 },
            { label: "Addicted / Can't stop", value: 1 }
        ]
    },
    {
        id: 'mood',
        question: "How is your general mood today?",
        options: [
            { label: "Happy & Energetic", value: 10 },
            { label: "Calm / Neutral", value: 7 },
            { label: "Low energy / Sad", value: 4 },
            { label: "Anxious / Irritable", value: 2 }
        ]
    }
];

const QuizPage = () => {
    const navigate = useNavigate();
    const { updateQuiz, updateUser } = useUser();
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});

    const handleAnswer = (value) => {
        const qId = questions[currentStep].id;
        const newAnswers = { ...answers, [qId]: value };
        setAnswers(newAnswers);

        if (currentStep < questions.length - 1) {
            setTimeout(() => setCurrentStep(currentStep + 1), 250);
        } else {
            console.log("Quiz Complete. Saving results...");

            // Update User Profile
            updateUser({
                dietPref: newAnswers.dietPref,
                fitnessGoal: newAnswers.fitnessGoal
            });

            // Update Quiz Results
            updateQuiz({
                stressLevel: mapToLevel(newAnswers.stress),
                sleepQuality: newAnswers.sleep,
                screenTimeRisk: mapToRisk(newAnswers.screen)
            });

            console.log("Navigating to Analysis...");
            setTimeout(() => navigate('/analysis'), 500);
        }
    };

    // Helpers to map raw scores back to context format if needed, 
    // though the context uses simple numbers right now.
    const mapToLevel = (val) => 11 - val; // Invert for "Level" (1=Good, 10=Bad) if context expects that? 
    // Wait, context expects "StressLevel" where 10 is good? 
    // Let's look at Context logic: 
    // "stressFactor = ((10 - quizResults.stressLevel) / 10) * 10;"
    // If stressLevel is 10, factor is 0. So High Stress = 10.
    // My values above: "Overwhelmed" = 1 (Bad).
    // So I should map: 1 -> 9 (High Stress), 10 -> 1 (Low Stress).
    // Let's just pass raw values and fix Context logic or fix mapping here.
    // Easier to fix mapping here to match "Stress Level" intuition (High Number = High Stress).
    // Value 1 (Bad) -> Stress 9. Value 10 (Good) -> Stress 1.

    // Revised mapping for Context:
    // Stress: context (10 = High Bad). My val (1 = Bad). => Level = 11 - Val.

    // Sleep: context (10 = Good). SleepFactor = (sleep / 10) * 10.
    // My val (10 = Good). Direct map.

    const mapToRisk = (val) => val < 4 ? 'High' : val < 7 ? 'Moderate' : 'Low';

    const progress = ((currentStep + 1) / questions.length) * 100;

    return (
        <PageTransition>
            <div style={{ padding: '16px', maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', minHeight: '90vh', justifyContent: 'center', paddingBottom: '100px' }}>

                {/* Header with Back Button */}
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                    <button
                        onClick={() => currentStep > 0 ? setCurrentStep(currentStep - 1) : navigate(-1)}
                        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
                    >
                        ← Back
                    </button>
                    <div style={{ flex: 1 }}></div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{currentStep + 1} / {questions.length}</span>
                </div>

                {/* Progress Bar */}
                <div style={{ height: '6px', background: 'var(--bg-card)', borderRadius: '10px', marginBottom: '40px', overflow: 'hidden' }}>
                    <Motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                        style={{ height: '100%', background: 'var(--primary)' }}
                    />
                </div>

                <h2 style={{ fontSize: '1.8rem', marginBottom: '32px', textAlign: 'center' }}>
                    {questions[currentStep].question}
                </h2>

                <div style={{ display: 'grid', gap: '16px' }}>
                    {questions[currentStep].options.map((option, idx) => (
                        <Motion.button
                            key={idx}
                            whileHover={{ scale: 1.02, backgroundColor: 'var(--bg-card-hover)' }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleAnswer(option.value)}
                            style={{
                                padding: '20px',
                                borderRadius: 'var(--radius-md)',
                                background: 'var(--bg-card)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                color: 'var(--text-main)',
                                textAlign: 'left',
                                fontSize: '1.1rem',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}
                        >
                            {option.label}
                            <div style={{
                                width: '20px', height: '20px', borderRadius: '50%',
                                border: '2px solid var(--text-muted)',
                                opacity: 0.5
                            }} />
                        </Motion.button>
                    ))}
                </div>

            </div>
        </PageTransition>
    );
};

export default QuizPage;
