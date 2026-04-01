import { useState, useRef, useEffect } from 'react';
import { Camera, RefreshCw, AlertTriangle } from 'lucide-react';
import Button from '../ui/Button';

const FaceScanModule = () => {
    const videoRef = useRef(null);
    const activeStreamRef = useRef(null);
    const [scanning, setScanning] = useState(false);
    const [result, setResult] = useState(null);

    const startScan = async () => {
        try {
            setScanning(true);
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
            activeStreamRef.current = mediaStream;
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }

            // Simulate analysis time
            setTimeout(() => {
                stopScan(mediaStream);
                setResult({
                    fatigue: 'Low',
                    stress: 'Moderate',
                    skinHealth: 'Good',
                    hydration: 'Needs Improvement'
                });
                setScanning(false);
            }, 4000);
        } catch (err) {
            console.error("Camera access denied", err);
            // Fallback result for demo if camera fails
            setScanning(true);
            setTimeout(() => {
                setResult({
                    fatigue: 'Detected',
                    stress: 'High',
                    skinHealth: 'Fair',
                    hydration: 'Low'
                });
                setScanning(false);
            }, 3000);
        }
    };

    const stopScan = (activeStream) => {
        if (activeStream) {
            activeStream.getTracks().forEach(track => track.stop());
            if (activeStream === activeStreamRef.current) {
                activeStreamRef.current = null;
            }
        }
    };

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (activeStreamRef.current) {
                activeStreamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    return (
        <div style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-md)',
            padding: '24px',
            gridColumn: 'span 2'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3>Face Scan Wellness</h3>
                <span style={{ fontSize: '0.7rem', padding: '4px 8px', borderRadius: '4px', background: 'rgba(248,113,113,0.1)', color: 'var(--danger)' }}>
                    Experimental
                </span>
            </div>

            {!result && !scanning && (
                <div style={{
                    height: '200px', background: '#000', borderRadius: '12px',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    border: '1px dashed var(--text-muted)'
                }}>
                    <Camera size={40} color="var(--text-muted)" style={{ marginBottom: '16px' }} />
                    <Button onClick={startScan}>Start Wellness Scan</Button>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '12px' }}>
                        Privacy focused. Data is processed locally.
                    </p>
                </div>
            )}

            {scanning && (
                <div style={{ position: 'relative', height: '200px', borderRadius: '12px', overflow: 'hidden', background: '#000' }}>
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }}
                    />
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'
                    }}>
                        <RefreshCw className="animate-spin" size={32} color="var(--primary)" />
                        <p style={{ marginTop: '12px', fontWeight: 'bold' }}>Analyzing facial markers...</p>
                    </div>
                    {/* Scanning Grid Overlay */}
                    <div style={{
                        position: 'absolute', top: '10%', left: '10%', right: '10%', bottom: '10%',
                        border: '2px solid rgba(56, 189, 248, 0.5)', borderRadius: '20px'
                    }} />
                </div>
            )}

            {result && (
                <div style={{ paddingTop: '16px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                        <ResultItem label="Fatigue" value={result.fatigue} />
                        <ResultItem label="Stress" value={result.stress} />
                        <ResultItem label="Skin Glow" value={result.skinHealth} />
                        <ResultItem label="Hydration" value={result.hydration} />
                    </div>
                    <div style={{ padding: '12px', background: 'rgba(251, 191, 36, 0.1)', borderRadius: '8px', display: 'flex', gap: '8px' }}>
                        <AlertTriangle size={16} color="var(--warning)" style={{ flexShrink: 0 }} />
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Not a medical diagnosis. Based on visual cues only.
                        </p>
                    </div>
                    <Button variant="ghost" onClick={() => setResult(null)} style={{ width: '100%', marginTop: '12px' }}>
                        Scan Again
                    </Button>
                </div>
            )}
        </div>
    );
};

const ResultItem = ({ label, value }) => (
    <div style={{ background: 'var(--bg-app)', padding: '12px', borderRadius: '8px' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</div>
        <div style={{ fontWeight: '600' }}>{value}</div>
    </div>
);

export default FaceScanModule;
