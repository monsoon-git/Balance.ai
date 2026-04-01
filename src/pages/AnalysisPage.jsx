import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { motion as Motion } from 'framer-motion';
import { CheckCircle, Dumbbell, Utensils, Brain, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { KEYS } from '../services/api';

const AnalysisPage = () => {
    const navigate = useNavigate();
    const { calculateWellness, wellnessScore, userProfile, quizResults, updateUser } = useUser();
    const [loading, setLoading] = useState(true);
    const [aiPlan, setAiPlan] = useState(null);

    useEffect(() => {
        // If we already have a plan in the context, use it instead of regenerating
        if (userProfile.aiPlan && !aiPlan) {
            setAiPlan(userProfile.aiPlan);
            setLoading(false);
            return;
        }

        // If we are already loading or have a plan, don't run again
        if (!loading || aiPlan) return;

        const generatePlan = async () => {
            // Calculate numeric score first
            await calculateWellness();

            try {
                // Call Grok API for personalized plan
                const prompt = `
                    Generate a personalized 1-day Wellness Plan (JSON format) for:
                    User: ${userProfile.name}, ${userProfile.age} years old.
                    Goal: ${userProfile.fitnessGoal}. Diet: ${userProfile.dietPref}.
                    Current Status: Stress Level ${quizResults.stressLevel}/10 (10 is good), Sleep ${quizResults.sleepQuality}/10.
                    
                    Return ONLY raw JSON with keys: 
                    "diet" (breakfast, lunch, dinner, snack - short strings), 
                    "fitness" (activity name, duration), 
                    "insight" (one sentence motivation).
                    Do not use markdown formatting.
                `;

                const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${KEYS.GROK_API_KEY}`
                    },
                    body: JSON.stringify({
                        messages: [{ role: "user", content: prompt }],
                        model: "llama-3.1-8b-instant"
                    })
                });

                const data = await res.json();
                const jsonStr = data.choices?.[0]?.message?.content || "{}";
                // Try to parse JSON from response (handling potential markdown wrappers)
                const cleanJson = jsonStr.replace(/```json/g, '').replace(/```/g, '').trim();
                const plan = JSON.parse(cleanJson);

                // Validate Plan Structure to avoid empty state
                if (!plan.diet || !plan.fitness) {
                    console.warn("Invalid Plan Structure received:", plan);
                    throw new Error("Invalid or Empty AI Response");
                }

                setAiPlan(plan);
                updateUser({ aiPlan: plan }); // Save to context

            } catch (err) {
                console.error("AI Plan Gen Failed", err);
                // Fallback Plan
                const fallback = {
                    diet: { breakfast: "Oatmeal & Fruit", lunch: "Grilled Veggie Wrap", dinner: "Quinoa Salad", snack: "Nuts" },
                    fitness: { activity: "30 min Brisk Walk", duration: "30 mins" },
                    insight: "Focus on consistency today."
                };
                setAiPlan(fallback);
                updateUser({ aiPlan: fallback });
            } finally {
                setLoading(false);
            }
        };

        generatePlan();
    }, [calculateWellness, quizResults, updateUser, userProfile, aiPlan, loading]);

    if (loading) {
        return (
            <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                height: '80vh', textAlign: 'center', padding: '24px'
            }}>
                <Motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    style={{
                        width: '60px', height: '60px',
                        border: '4px solid var(--bg-card)',
                        borderTop: '4px solid var(--primary)',
                        borderRadius: '50%', marginBottom: '24px'
                    }}
                />
                <h2 style={{ fontSize: '1.5rem' }}>AI is crafting your plan...</h2>
                <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Designing a {userProfile.dietPref} diet for {userProfile.fitnessGoal}</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '16px', maxWidth: '800px', margin: '0 auto', paddingBottom: '100px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <h1 style={{ marginBottom: '8px' }}>Your Personal Plan</h1>
                <p style={{ color: 'var(--text-muted)' }}>Score: <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{wellnessScore}/100</span></p>
            </div>

            <div style={{ display: 'grid', gap: '24px' }}>
                {/* Insight Card */}
                <Card className="border-l-4 border-[var(--primary)]">
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'start' }}>
                        <Brain size={24} color="var(--primary)" />
                        <div>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>AI Insight</h3>
                            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>"{aiPlan?.insight}"</p>
                        </div>
                    </div>
                </Card>

                {/* Diet Plan */}
                <div>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                        <Utensils size={20} /> Today's Menu ({userProfile.dietPref})
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px' }}>
                        <PlanItem label="Breakfast" value={aiPlan?.diet?.breakfast} />
                        <PlanItem label="Lunch" value={aiPlan?.diet?.lunch} />
                        <PlanItem label="Snack" value={aiPlan?.diet?.snack} />
                        <PlanItem label="Dinner" value={aiPlan?.diet?.dinner} />
                    </div>
                </div>

                {/* Fitness Plan */}
                <div>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                        <Dumbbell size={20} /> Recommended Activity
                    </h3>
                    <Card>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{aiPlan?.fitness?.activity}</div>
                                <div style={{ color: 'var(--text-muted)' }}>Duration: {aiPlan?.fitness?.duration}</div>
                            </div>
                            <CheckCircle size={32} color="var(--success)" style={{ opacity: 0.5 }} />
                        </div>
                    </Card>
                </div>
            </div>

            <Button onClick={() => navigate('/dashboard')} style={{ width: '100%', marginTop: '40px' }}>
                Go to Dashboard <ArrowRight size={18} />
            </Button>
        </div>
    );
};

const PlanItem = ({ label, value }) => (
    <div style={{ background: 'var(--bg-card)', padding: '16px', borderRadius: '12px' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>{label}</div>
        <div style={{ fontWeight: '500', fontSize: '0.95rem' }}>{value}</div>
    </div>
);

export default AnalysisPage;
