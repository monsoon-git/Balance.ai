import { motion as Motion } from 'framer-motion';
import { useUser } from '../../context/UserContext';

const ScoreWidget = () => {
    const { wellnessScore } = useUser();
    // Default to 75 if not set (e.g. direct nav)
    const score = wellnessScore || 78;

    const circumference = 2 * Math.PI * 40; // r=40
    const progress = (score / 100) * circumference;
    const dashoffset = circumference - progress;

    return (
        <div style={{
            gridColumn: '1 / -1',
            background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(129, 140, 248, 0.1))',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
            border: '1px solid rgba(56, 189, 248, 0.2)'
        }}>
            <div style={{ minWidth: '150px' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Overall Wellbeing</h3>
                <p style={{ color: 'var(--primary)', fontWeight: '600' }}>
                    {score > 70 ? 'Improving' : 'Needs Attention'}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Based on mental & physical data</p>
            </div>

            <div style={{ position: 'relative', width: '100px', height: '100px' }}>
                <svg width="100" height="100" style={{ transform: 'rotate(-90deg)' }}>
                    <circle
                        cx="50" cy="50" r="40"
                        fill="transparent"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="8"
                    />
                    <Motion.circle
                        cx="50" cy="50" r="40"
                        fill="transparent"
                        stroke="var(--success)"
                        strokeWidth="8"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: dashoffset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </svg>
                <div style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.5rem', fontWeight: 'bold'
                }}>
                    {score}
                </div>
            </div>
        </div>
    );
};

export default ScoreWidget;
