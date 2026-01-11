import { useState, useEffect } from 'react';
import { Footprints, Droplets, Moon, Dumbbell } from 'lucide-react';
import { useUser } from '../../context/UserContext';

const ActivityWidget = () => {
    const { quizResults } = useUser();
    const [steps, setSteps] = useState(0);

    // Sync steps from localStorage (shared with StepCounterWidget)
    useEffect(() => {
        const checkSteps = () => {
            const savedData = localStorage.getItem('stepCounterData');
            if (savedData) {
                const data = JSON.parse(savedData);
                const today = new Date().toDateString();
                if (data.date === today) {
                    setSteps(data.steps || 0);
                }
            }
        };

        checkSteps();
        const interval = setInterval(checkSteps, 5000); // Update every 5s
        return () => clearInterval(interval);
    }, []);

    // Format steps for display
    const formatSteps = (s) => {
        if (s >= 1000) return `${(s / 1000).toFixed(1)}k`;
        return s.toString();
    };

    // Sleep from quiz (1-10 scale, map to hours estimate)
    const sleepHours = quizResults.sleepQuality >= 8 ? '8h' :
        quizResults.sleepQuality >= 5 ? '6h' : '4h';

    return (
        <div style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            gridColumn: '1 / -1'
        }}>
            <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>Daily Activity</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(60px, 1fr))', gap: '8px' }}>
                <ActivityItem icon={<Footprints size={20} />} value={formatSteps(steps)} label="Steps" color="#F472B6" />
                <ActivityItem icon={<Droplets size={20} />} value="0L" label="Water" color="#60A5FA" />
                <ActivityItem icon={<Moon size={20} />} value={sleepHours} label="Sleep" color="#818CF8" />
                <ActivityItem icon={<Dumbbell size={20} />} value="0m" label="Workout" color="#34D399" />
            </div>
        </div>
    );
};

const ActivityItem = ({ icon, value, label, color }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <div style={{
            padding: '12px',
            borderRadius: '12px',
            background: `${color}20`,
            color: color
        }}>
            {icon}
        </div>
        <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{value}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{label}</div>
        </div>
    </div>
);

export default ActivityWidget;
