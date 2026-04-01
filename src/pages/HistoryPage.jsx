import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import { ChevronLeft, TrendingUp, Calendar, Activity, Footprints, Camera, ScanFace, Utensils } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import { useUser } from '../context/UserContext';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/database';

const HistoryPage = () => {
    const navigate = useNavigate();
    const { wellnessScore } = useUser();
    const { user } = useAuth();
    const [stepHistory, setStepHistory] = useState([]);
    const [dailyScores, setDailyScores] = useState([]);
    const [dbLog, setDbLog] = useState([]);
    const [loading, setLoading] = useState(false);

    // Initial load
    useEffect(() => {
        // Load step data (local for now as step counter is local-first)
        const stepData = localStorage.getItem('stepCounterData');
        if (stepData) {
            const data = JSON.parse(stepData);
            setStepHistory([{ date: data.date, steps: data.steps }]);
        }

        if (user) {
            const loadRealHistory = async () => {
                setLoading(true);
                try {
                    // 1. Fetch real wellness wellness scores
                    const history = await db.getWellnessHistory(user.id);
                    const days = ['Sun', 'Sat', 'Fri', 'Thu', 'Wed', 'Tue', 'Mon'].reverse();
                    const weekData = days.map((d) => {
                        const record = history.find(h => {
                            const date = new Date(h.created_at).getDay();
                            const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                            return dayNames[date] === d;
                        });
                        return { day: d, score: record ? record.score : 0 };
                    });
                    setDailyScores(weekData);

                    // 2. Fetch Face and Food scans for the log
                    const faceScans = await db.getFaceScans(user.id);
                    const foodScans = await db.getFoodScans(user.id);

                    const combinedLog = [
                        ...faceScans.map(s => ({
                            type: 'face',
                            text: 'Face Scan Analysis',
                            time: new Date(s.created_at).toLocaleDateString(),
                            timestamp: new Date(s.created_at),
                            icon: <ScanFace size={18} />,
                            color: '#60A5FA'
                        })),
                        ...foodScans.map(s => ({
                            type: 'food',
                            text: `Food Scan: ${s.result?.name || 'Meal'}`,
                            time: new Date(s.created_at).toLocaleDateString(),
                            timestamp: new Date(s.created_at),
                            icon: <Utensils size={18} />,
                            color: '#34D399'
                        }))
                    ].sort((a, b) => b.timestamp - a.timestamp).slice(0, 5);

                    setDbLog(combinedLog);
                } catch (err) {
                    console.error("Error loading history:", err);
                } finally {
                    setLoading(false);
                }
            };
            loadRealHistory();
        } else {
            // Mock data for guests
            const currentScore = wellnessScore || 0;
            const mockDays = [
                { day: 'Mon', score: Math.max(0, currentScore - 10) },
                { day: 'Tue', score: Math.max(0, currentScore - 8) },
                { day: 'Wed', score: Math.max(0, currentScore - 5) },
                { day: 'Thu', score: Math.max(0, currentScore - 3) },
                { day: 'Fri', score: Math.max(0, currentScore - 2) },
                { day: 'Sat', score: Math.max(0, currentScore - 1) },
                { day: 'Sun', score: currentScore },
            ];
            setDailyScores(mockDays);
        }
    }, [user, wellnessScore]);

    const chartData = dailyScores.length > 0 ? dailyScores : [];
    const maxScore = Math.max(...chartData.map(d => d.score), 1);

    return (
        <PageTransition>
            <div style={{ padding: '16px', maxWidth: '800px', margin: '0 auto', paddingBottom: '100px' }}>
                <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-muted)' }}>
                    <ChevronLeft size={20} /> Back
                </button>

                <h1 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Wellness History</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Your progress over the last 7 days.</p>

                {/* Weekly Trend Chart */}
                <div style={{ background: 'var(--bg-card)', padding: '24px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                        <TrendingUp color="var(--primary)" />
                        <h3>Weekly Trend</h3>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', height: '200px', paddingBottom: '20px', position: 'relative' }}>
                        {loading && (
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.1)' }}>
                                Loading...
                            </div>
                        )}
                        {chartData.map((d, index) => (
                            <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flex: 1 }}>
                                <Motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${(d.score / maxScore) * 150}px` }}
                                    transition={{ duration: 0.8, delay: index * 0.1 }}
                                    style={{
                                        width: '8px',
                                        borderRadius: '4px',
                                        background: index === 6 ? 'var(--primary)' : 'var(--bg-card-hover)',
                                        position: 'relative'
                                    }}
                                >
                                    {index === 6 && d.score > 0 && (
                                        <div style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', fontWeight: 'bold' }}>
                                            {d.score}
                                        </div>
                                    )}
                                </Motion.div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{d.day}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Stats Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                    <StatCard icon={<Calendar color="#FBBF24" />} label="Streak" value={wellnessScore > 0 ? "1 Day" : "0 Days"} />
                    <StatCard icon={<Activity color="#34D399" />} label="Avg Score" value={wellnessScore || "0"} />
                </div>

                {/* Today's Activity */}
                <div style={{ background: 'var(--bg-card)', padding: '24px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
                    <h3 style={{ marginBottom: '16px' }}>Today's Activity</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {stepHistory.length > 0 && stepHistory[0].steps > 0 ? (
                            <ActivityLogItem
                                icon={<Footprints size={18} />}
                                text={`Walked ${stepHistory[0].steps.toLocaleString()} steps`}
                                time="Today"
                                color="#F472B6"
                            />
                        ) : (
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '20px' }}>
                                No activity recorded today. Start walking!
                            </div>
                        )}
                    </div>
                </div>

                {/* Recent Actions */}
                <div style={{ background: 'var(--bg-card)', padding: '24px', borderRadius: 'var(--radius-md)' }}>
                    <h3 style={{ marginBottom: '16px' }}>Recent Actions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {dbLog.length > 0 ? (
                            dbLog.map((log, i) => (
                                <ActivityLogItem
                                    key={i}
                                    icon={log.icon}
                                    text={log.text}
                                    time={log.time}
                                    color={log.color}
                                />
                            ))
                        ) : (
                            <>
                                <ActivityLogItem icon={<ScanFace size={18} />} text="Face Scan Completed" time="Use the scanner" color="#60A5FA" />
                                <ActivityLogItem icon={<Utensils size={18} />} text="Food Scan Available" time="Scan your meals" color="#34D399" />
                                <ActivityLogItem icon={<Camera size={18} />} text="Watch Wellness Shorts" time="Stay motivated" color="#F472B6" />
                            </>
                        )}
                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

const StatCard = ({ icon, label, value }) => (
    <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', width: 'fit-content' }}>
            {icon}
        </div>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{label}</div>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{value}</div>
    </div>
);

const ActivityLogItem = ({ icon, text, time, color }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-app)', borderRadius: '12px' }}>
        <div style={{ padding: '8px', borderRadius: '8px', background: `${color}20`, color }}>
            {icon}
        </div>
        <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '500', fontSize: '0.95rem' }}>{text}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{time}</div>
        </div>
    </div>
);

export default HistoryPage;
