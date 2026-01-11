import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Shield, Lock, Eye, EyeOff, AlertTriangle, Check, Baby } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import Button from '../components/ui/Button';

const ParentalControlsPage = () => {
    const navigate = useNavigate();
    const [settings, setSettings] = useState({
        enabled: false,
        pin: '',
        blockAdultContent: true,
        blockViolentContent: true,
        blockBloodGore: true,
        blockHarmfulContent: true,
        safeSearch: true,
        ageRestriction: 13
    });
    const [showPin, setShowPin] = useState(false);
    const [newPin, setNewPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [pinError, setPinError] = useState('');
    const [saved, setSaved] = useState(false);

    // Load settings from localStorage
    useEffect(() => {
        const savedSettings = localStorage.getItem('parentalControls');
        if (savedSettings) {
            setSettings(JSON.parse(savedSettings));
        }
    }, []);

    const handleToggle = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSetPin = () => {
        if (newPin.length < 4) {
            setPinError('PIN must be at least 4 digits');
            return;
        }
        if (newPin !== confirmPin) {
            setPinError('PINs do not match');
            return;
        }
        setSettings(prev => ({ ...prev, pin: newPin, enabled: true }));
        setNewPin('');
        setConfirmPin('');
        setPinError('');
    };

    const handleSave = () => {
        localStorage.setItem('parentalControls', JSON.stringify(settings));
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <PageTransition>
            <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto', paddingBottom: '110px' }}>
                <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-muted)' }}>
                    <ChevronLeft size={20} /> Back
                </button>

                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                    <div style={{
                        width: '60px', height: '60px', borderRadius: '16px',
                        background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(168, 85, 247, 0.2))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <Shield size={28} color="var(--primary)" />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '1.8rem', marginBottom: '4px' }}>Parental Controls</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Protect your child from harmful content</p>
                    </div>
                </div>

                {/* Enable/Disable */}
                <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: '16px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Baby size={24} color={settings.enabled ? 'var(--success)' : 'var(--text-muted)'} />
                            <div>
                                <div style={{ fontWeight: '600' }}>Parental Controls</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                    {settings.enabled ? 'Active - Content is being filtered' : 'Disabled - All content visible'}
                                </div>
                            </div>
                        </div>
                        <ToggleSwitch enabled={settings.enabled} onToggle={() => handleToggle('enabled')} />
                    </div>
                </div>

                {/* PIN Setup */}
                <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: '16px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                        <Lock size={20} color="var(--primary)" />
                        <h3>PIN Protection</h3>
                    </div>

                    {settings.pin ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success)' }}>
                            <Check size={18} />
                            <span>PIN is set. Only you can change these settings.</span>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPin ? 'text' : 'password'}
                                    placeholder="Enter new PIN"
                                    value={newPin}
                                    onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    style={inputStyle}
                                />
                                <button onClick={() => setShowPin(!showPin)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                                    {showPin ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            <input
                                type="password"
                                placeholder="Confirm PIN"
                                value={confirmPin}
                                onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                style={inputStyle}
                            />
                            {pinError && <div style={{ color: 'var(--danger)', fontSize: '0.85rem' }}>{pinError}</div>}
                            <Button onClick={handleSetPin} variant="secondary">Set PIN</Button>
                        </div>
                    )}
                </div>

                {/* Content Filters */}
                <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: '16px', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <AlertTriangle size={20} color="var(--warning)" />
                        <h3>Content Filters</h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <FilterItem
                            label="Block Adult/Sexual Content"
                            description="Hide 18+ and explicit content"
                            enabled={settings.blockAdultContent}
                            onToggle={() => handleToggle('blockAdultContent')}
                        />
                        <FilterItem
                            label="Block Violent Content"
                            description="Hide fighting, weapons, violence"
                            enabled={settings.blockViolentContent}
                            onToggle={() => handleToggle('blockViolentContent')}
                        />
                        <FilterItem
                            label="Block Blood/Gore"
                            description="Hide graphic imagery"
                            enabled={settings.blockBloodGore}
                            onToggle={() => handleToggle('blockBloodGore')}
                        />
                        <FilterItem
                            label="Block Harmful Content"
                            description="Hide self-harm, drugs, dangerous activities"
                            enabled={settings.blockHarmfulContent}
                            onToggle={() => handleToggle('blockHarmfulContent')}
                        />
                        <FilterItem
                            label="Safe Search"
                            description="Enable safe search on all content"
                            enabled={settings.safeSearch}
                            onToggle={() => handleToggle('safeSearch')}
                        />
                    </div>
                </div>

                {/* Age Restriction */}
                <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: '16px', marginBottom: '24px' }}>
                    <div style={{ marginBottom: '12px' }}>
                        <div style={{ fontWeight: '600', marginBottom: '4px' }}>Age Restriction</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Only show content appropriate for this age</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {[7, 10, 13, 16, 18].map(age => (
                            <button
                                key={age}
                                onClick={() => setSettings(prev => ({ ...prev, ageRestriction: age }))}
                                style={{
                                    padding: '10px 20px',
                                    borderRadius: '8px',
                                    background: settings.ageRestriction === age ? 'var(--primary)' : 'var(--bg-app)',
                                    color: settings.ageRestriction === age ? 'black' : 'var(--text-main)',
                                    fontWeight: 'bold',
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                {age}+
                            </button>
                        ))}
                    </div>
                </div>

                {/* Save Button */}
                <Button onClick={handleSave} style={{ width: '100%' }}>
                    {saved ? '✓ Saved!' : 'Save Settings'}
                </Button>
            </div>
        </PageTransition>
    );
};

const FilterItem = ({ label, description, enabled, onToggle }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
            <div style={{ fontWeight: '500' }}>{label}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{description}</div>
        </div>
        <ToggleSwitch enabled={enabled} onToggle={onToggle} />
    </div>
);

const ToggleSwitch = ({ enabled, onToggle }) => (
    <button
        onClick={onToggle}
        style={{
            width: '50px', height: '28px', borderRadius: '14px',
            background: enabled ? 'var(--primary)' : 'var(--bg-app)',
            border: 'none', cursor: 'pointer', position: 'relative',
            transition: 'background 0.2s'
        }}
    >
        <div style={{
            width: '22px', height: '22px', borderRadius: '50%',
            background: 'white', position: 'absolute', top: '3px',
            left: enabled ? '25px' : '3px', transition: 'left 0.2s'
        }} />
    </button>
);

const inputStyle = {
    width: '100%', padding: '12px 16px', borderRadius: '12px',
    background: 'var(--bg-app)', border: '1px solid var(--bg-card-hover)',
    color: 'var(--text-main)', fontSize: '1rem'
};

export default ParentalControlsPage;
