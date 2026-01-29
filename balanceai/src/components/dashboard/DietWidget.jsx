import { Utensils, Apple, Coffee } from 'lucide-react';
import Card from '../ui/Card';

const DietWidget = () => {
    return (
        <div style={{
            gridColumn: '1 / -1',
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-md)',
            padding: '16px'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.2rem' }}>Diet & Calories</h3>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Target: 2200 kcal</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
                <FoodItem icon={<Apple size={18} />} title="Nutrition" desc="Focus on proteins today" color="var(--success)" />
                <FoodItem icon={<Coffee size={18} />} title="Hydration" desc="Drink 2 more glasses" color="var(--primary)" />
            </div>

            <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                <p style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '4px' }}>AI Suggestion:</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    "Based on your study schedule, try lighter meals to avoid afternoon fatigue."
                </p>
            </div>
        </div>
    );
};

const FoodItem = ({ icon, title, desc, color }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'var(--bg-app)', borderRadius: '8px' }}>
        <div style={{ padding: '8px', borderRadius: '8px', background: `${color}20`, color: color }}>
            {icon}
        </div>
        <div>
            <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{title}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{desc}</div>
        </div>
    </div>
);

export default DietWidget;
