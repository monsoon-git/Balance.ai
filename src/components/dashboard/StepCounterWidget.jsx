import { useState, useEffect } from 'react';
import { Footprints, Flame, Target } from 'lucide-react';

const StepCounterWidget = () => {
    const [steps, setSteps] = useState(() => {
        const savedData = localStorage.getItem('stepCounterData');
        if (savedData) {
            const data = JSON.parse(savedData);
            const today = new Date().toDateString();
            if (data.date === today) {
                return data.steps;
            }
        }
        return 0;
    });

    const [isTracking, setIsTracking] = useState(() => {
        const savedData = localStorage.getItem('stepCounterData');
        if (savedData) {
            const data = JSON.parse(savedData);
            const today = new Date().toDateString();
            if (data.date === today) {
                return data.isTracking;
            }
        }
        return false;
    });

    const STEP_GOAL = 10000;
    const CALORIES_PER_STEP = 0.04; // Average calories burned per step

    // Request permission and start tracking
    const startTracking = async () => {
        try {
            // Request permission for device motion (required on iOS 13+)
            if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
                const permission = await DeviceMotionEvent.requestPermission();
                if (permission !== 'granted') {
                    alert("Motion permission denied. Step counting won't work.");
                    return;
                }
            }
            setIsTracking(true);
        } catch (err) {
            console.error("Motion permission error:", err);
            // Fall back to simulation mode
            setIsTracking(true);
        }
    };

    // Device motion step detection
    useEffect(() => {
        if (!isTracking) return;

        let lastAcceleration = 0;
        let stepThreshold = 12; // Acceleration threshold for step detection
        let lastStepTime = 0;
        let minStepInterval = 300; // Minimum ms between steps

        const handleMotion = (event) => {
            const acceleration = event.accelerationIncludingGravity;
            if (!acceleration) return;

            const totalAcceleration = Math.sqrt(
                acceleration.x ** 2 +
                acceleration.y ** 2 +
                acceleration.z ** 2
            );

            const now = Date.now();
            const accelerationDelta = Math.abs(totalAcceleration - lastAcceleration);

            // Detect step based on acceleration spike
            if (accelerationDelta > stepThreshold && now - lastStepTime > minStepInterval) {
                setSteps(prev => prev + 1);
                lastStepTime = now;
            }

            lastAcceleration = totalAcceleration;
        };

        window.addEventListener('devicemotion', handleMotion);

        // Simulation fallback for desktop/testing
        let simulationInterval;
        if (!('DeviceMotionEvent' in window)) {
            simulationInterval = setInterval(() => {
                setSteps(prev => prev + Math.floor(Math.random() * 3));
            }, 2000);
        }

        return () => {
            window.removeEventListener('devicemotion', handleMotion);
            if (simulationInterval) clearInterval(simulationInterval);
        };
    }, [isTracking]);


    // Save steps to localStorage
    useEffect(() => {
        localStorage.setItem('stepCounterData', JSON.stringify({
            steps,
            isTracking,
            date: new Date().toDateString()
        }));
    }, [steps, isTracking]);

    const caloriesBurned = Math.round(steps * CALORIES_PER_STEP);
    const progress = Math.min((steps / STEP_GOAL) * 100, 100);

    return (
        <div style={{
            gridColumn: '1 / -1',
            background: 'var(--bg-card)',
            padding: '16px',
            borderRadius: '16px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Progress */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: `${progress}%`,
                background: 'linear-gradient(to top, rgba(56, 189, 248, 0.2), transparent)',
                transition: 'height 0.5s ease',
                pointerEvents: 'none'
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            width: '48px', height: '48px', borderRadius: '12px',
                            background: 'rgba(56, 189, 248, 0.15)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Footprints size={24} color="var(--primary)" />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.1rem' }}>Step Counter</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                {isTracking ? 'Tracking...' : 'Tap to start'}
                            </p>
                        </div>
                    </div>

                    {!isTracking && (
                        <button
                            onClick={startTracking}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '8px',
                                background: 'var(--primary)',
                                color: 'black',
                                fontWeight: 'bold',
                                border: 'none',
                                cursor: 'pointer'
                            }}
                        >
                            Start
                        </button>
                    )}
                </div>

                {/* Steps Display */}
                <div style={{ textAlign: 'center', margin: '24px 0' }}>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', lineHeight: 1 }}>
                        {steps.toLocaleString()}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        / {STEP_GOAL.toLocaleString()} steps
                    </div>
                </div>

                {/* Progress Bar */}
                <div style={{
                    height: '8px',
                    background: 'var(--bg-app)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    marginBottom: '16px'
                }}>
                    <div style={{
                        height: '100%',
                        width: `${progress}%`,
                        background: 'linear-gradient(90deg, var(--primary), #34D399)',
                        borderRadius: '4px',
                        transition: 'width 0.3s ease'
                    }} />
                </div>

                {/* Stats Row */}
                <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center', marginBottom: '4px' }}>
                            <Flame size={16} color="var(--warning)" />
                            <span style={{ fontWeight: 'bold' }}>{caloriesBurned}</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Calories</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center', marginBottom: '4px' }}>
                            <Target size={16} color="var(--success)" />
                            <span style={{ fontWeight: 'bold' }}>{Math.round(progress)}%</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Goal</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                            {(steps * 0.0008).toFixed(1)} km
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Distance</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StepCounterWidget;
