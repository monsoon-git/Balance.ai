import { Smartphone, Monitor } from 'lucide-react';

const ScreenTimeModule = () => {
    return (
        <div style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-md)',
            padding: '24px',
            gridColumn: 'span 2'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3>Digital Wellbeing</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>4h 12m today</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <AppUsageItem icon={<Smartphone />} name="Social Media" time="2h 30m" color="#E1306C" percent={60} />
                <AppUsageItem icon={<Monitor />} name="Productivity" time="1h 15m" color="#3B82F6" percent={30} />
                <AppUsageItem icon={<Monitor />} name="Entertainment" time="27m" color="#EF4444" percent={10} />
            </div>

            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--text-muted)' }}></div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Extension Sync: <span style={{ fontStyle: 'italic' }}>Pending Installation</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

const AppUsageItem = ({ icon, name, time, color, percent }) => (
    <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '0.9rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>{icon} {name}</span>
            <span>{time}</span>
        </div>
        <div style={{ height: '6px', background: 'var(--bg-app)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${percent}%`, height: '100%', background: color, borderRadius: '4px' }}></div>
        </div>
    </div>
);

export default ScreenTimeModule;
