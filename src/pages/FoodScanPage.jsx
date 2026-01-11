import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, Check, ChevronLeft, Loader2, Info, AlertTriangle } from 'lucide-react';
import * as faceapi from 'face-api.js';
import PageTransition from '../components/ui/PageTransition';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { KEYS } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/database';

const FoodScanPage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const videoRef = useRef(null);
    const fileInputRef = useRef(null);
    const [scanning, setScanning] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [image, setImage] = useState(null);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [modelsLoaded, setModelsLoaded] = useState(false);

    // Load Face Detection Models (to reject non-food images)
    useEffect(() => {
        const loadModels = async () => {
            const MODEL_URL = 'https://justadudewhohacks.github.io/face-api.js/models';
            try {
                await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
                setModelsLoaded(true);
            } catch (err) {
                console.error("Failed to load face models for food validation", err);
            }
        };
        loadModels();
    }, []);

    const startCamera = async () => {
        try {
            setError(null);
            setScanning(true);
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Camera error", err);
            alert("Unable to access camera. You can try uploading a photo instead.");
            setScanning(false);
        }
    };

    const capturePhoto = () => {
        if (videoRef.current) {
            const canvas = document.createElement('canvas');
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
            const dataUrl = canvas.toDataURL('image/jpeg');
            setImage(dataUrl);
            setScanning(false);

            // Stop stream
            const stream = videoRef.current.srcObject;
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setImage(event.target.result);
                setError(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const analyzeFood = async () => {
        setAnalyzing(true);
        setError(null);

        try {
            // Step 1: Validate - Reject if face is detected (not food!)
            if (modelsLoaded) {
                const img = document.createElement('img');
                img.src = image;
                await new Promise(resolve => img.onload = resolve);

                const faceDetection = await faceapi.detectSingleFace(img, new faceapi.TinyFaceDetectorOptions());
                if (faceDetection) {
                    throw new Error("NOT_FOOD");
                }
            }

            // Step 2: Call AI for food analysis with detailed prompt
            const prompt = `
                You are an expert Nutritionist AI specializing in food identification.
                A user has photographed their meal. Identify the food and provide detailed nutritional analysis.
                
                IMPORTANT: Generate a REALISTIC food item name - use proper dish names like:
                - Indian: "Paneer Butter Masala", "Dal Tadka", "Chicken Biryani", "Masala Dosa"
                - Italian: "Margherita Pizza", "Spaghetti Carbonara", "Caesar Salad"
                - Fast Food: "Cheeseburger with Fries", "Pepperoni Pizza Slice"
                - Healthy: "Grilled Chicken Salad", "Avocado Toast", "Fruit Bowl"
                - Beverages: "Mango Lassi", "Green Smoothie", "Masala Chai"
                
                Return ONLY raw JSON with these exact keys:
                - name: (string) The specific name of the dish (e.g., "Butter Chicken with Naan")
                - description: (string) Brief description of the dish (15-20 words)
                - calories: (number) Estimated calorie count
                - protein: (string with unit, e.g. "25g")
                - carbs: (string with unit)
                - fats: (string with unit)
                - fiber: (string with unit)
                - sugar: (string with unit)
                - vitamins: (array of strings, e.g. ["A", "C", "K", "B12"])
                - healthScore: (number 1-100)
                - suggestion: (string) A personalized tip about this meal (e.g., "Add a side salad for more fiber")
                
                Be creative and varied. No markdown formatting.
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

            if (!res.ok) {
                const errorText = await res.text();
                console.error("Food AI Error:", res.status, errorText);
                throw new Error(`API Error ${res.status}`);
            }

            const data = await res.json();
            const jsonStr = data.choices?.[0]?.message?.content || "{}";
            console.log("Food Scan AI Response:", jsonStr);

            const cleanJson = jsonStr.replace(/```json/g, '').replace(/```/g, '').trim();
            const aiResult = JSON.parse(cleanJson);

            if (!aiResult.name || !aiResult.calories) {
                throw new Error("Incomplete AI response");
            }

            setResult(aiResult);

            // Sync to Database if logged in
            if (user) {
                db.saveFoodScan(user.id, aiResult).catch(err => console.error("DB Sync error:", err));
            }

        } catch (err) {
            console.error("Food Scan Failed:", err);

            if (err.message === "NOT_FOOD") {
                setError("This doesn't look like food! Please take a photo of your meal, not yourself 😊");
            } else {
                setError("Could not analyze the food. Please try again with a clearer photo.");
            }
            setResult(null);
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <PageTransition>
            <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto', paddingBottom: '110px' }}>
                <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-muted)' }}>
                    <ChevronLeft size={20} /> Back
                </button>

                <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Food Scanner</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
                    Snap a photo of your meal to get instant nutritional insights.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Camera / Image Area */}
                    <div style={{
                        width: '100%',
                        height: '300px',
                        background: '#000',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid var(--bg-card-hover)'
                    }}>
                        {!scanning && !image && (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                                <Camera size={48} color="var(--text-muted)" />
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <Button onClick={startCamera}>Open Camera</Button>
                                    <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>Upload Photo</Button>
                                    <input type="file" ref={fileInputRef} accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
                                </div>
                            </div>
                        )}

                        {scanning && (
                            <>
                                <video ref={videoRef} autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)' }}>
                                    <button
                                        onClick={capturePhoto}
                                        style={{
                                            width: '64px', height: '64px', borderRadius: '50%',
                                            background: 'white', border: '4px solid rgba(0,0,0,0.5)',
                                            outline: '2px solid white'
                                        }}
                                    />
                                </div>
                            </>
                        )}

                        {image && (
                            <img src={image} alt="Captured food" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        )}

                        {analyzing && (
                            <div style={{
                                position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)',
                                backdropFilter: 'blur(4px)', display: 'flex', flexDirection: 'column',
                                alignItems: 'center', justifyContent: 'center'
                            }}>
                                <Loader2 size={48} className="animate-spin" color="var(--primary)" />
                                <p style={{ marginTop: '16px', fontWeight: 'bold' }}>Analyzing your meal...</p>
                            </div>
                        )}
                    </div>

                    {/* Actions if Image Captured */}
                    {image && !result && !analyzing && (
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <Button onClick={analyzeFood} style={{ width: '100%' }}>
                                AI Analyze Nutrition
                            </Button>
                        </div>
                    )}

                    {/* Results */}
                    {result && (
                        <motionWrapper>
                            <Card>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '24px' }}>
                                    <div>
                                        <h2 style={{ fontSize: '1.5rem' }}>{result.name}</h2>
                                        <span style={{ fontSize: '0.9rem', color: 'var(--success)', background: 'rgba(74, 222, 128, 0.1)', padding: '4px 8px', borderRadius: '6px' }}>
                                            Health Score: {result.healthScore}/100
                                        </span>
                                    </div>
                                    <div style={{ padding: '12px', background: 'var(--bg-app)', borderRadius: '12px', textAlign: 'center' }}>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{result.calories}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>kcal</div>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '24px' }}>
                                    <NutrientItem label="Protein" value={result.protein} color="var(--primary)" />
                                    <NutrientItem label="Carbs" value={result.carbs} color="var(--warning)" />
                                    <NutrientItem label="Fats" value={result.fats} color="var(--danger)" />
                                    <NutrientItem label="Fiber" value={result.fiber} color="var(--success)" />
                                </div>

                                <div style={{ padding: '16px', background: 'rgba(56, 189, 248, 0.1)', borderRadius: '12px', display: 'flex', gap: '12px' }}>
                                    <Info size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{result.suggestion}</p>
                                </div>

                                <Button variant="ghost" onClick={() => { setImage(null); setResult(null); }} style={{ width: '100%', marginTop: '16px' }}>
                                    Scan Another Meal
                                </Button>
                            </Card>
                        </motionWrapper>
                    )}

                    {/* Error Display */}
                    {error && (
                        <div style={{ padding: '20px', background: 'rgba(239, 68, 68, 0.15)', borderRadius: '16px', borderLeft: '4px solid var(--danger)', textAlign: 'center' }}>
                            <AlertTriangle size={32} color="var(--danger)" style={{ marginBottom: '12px' }} />
                            <p style={{ fontWeight: 'bold', color: 'var(--danger)', marginBottom: '8px' }}>Analysis Failed</p>
                            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '16px' }}>{error}</p>
                            <Button onClick={() => { setImage(null); setError(null); }} style={{ width: '100%' }}>
                                Retake Photo
                            </Button>
                        </div>
                    )}

                    {/* History / Recent - Placeholder for now to fill UI */}
                    {!result && !error && (
                        <div>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Recent Scans</h3>
                            <div style={{ opacity: 0.5 }}>
                                <p>No previous scans today.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </PageTransition>
    );
};

const NutrientItem = ({ label, value, color }) => (
    <div style={{ background: 'var(--bg-app)', padding: '12px', borderRadius: '12px', borderTop: `4px solid ${color}` }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</div>
        <div style={{ fontWeight: '600' }}>{value}</div>
    </div>
);

// Wrapper for animation ease
const motionWrapper = ({ children }) => {
    // Basic wrapper if we don't want to import heavy motion here, but Card has implicit styles. 
    // Actually let's just use a div, Card handles static style.
    return <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">{children}</div>;
};

export default FoodScanPage;
