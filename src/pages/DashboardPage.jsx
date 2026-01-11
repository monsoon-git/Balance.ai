import { useNavigate } from 'react-router-dom';
import { Play, Camera, Download, ExternalLink } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import ScoreWidget from '../components/dashboard/ScoreWidget';
import ActivityWidget from '../components/dashboard/ActivityWidget';
import DietWidget from '../components/dashboard/DietWidget';
import StepCounterWidget from '../components/dashboard/StepCounterWidget';
import { useUser } from '../context/UserContext';

const DashboardPage = () => {
    const { userProfile, dbLoading } = useUser();
    const navigate = useNavigate();

    return (
        <PageTransition>
            {dbLoading && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: '9999', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
                    <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%' }} />
                </div>
            )}
            <div style={{ padding: '16px', maxWidth: '800px', margin: '0 auto', paddingBottom: '110px' }}>
                <header style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <h1 style={{ fontSize: '1.5rem' }}>Hi, {userProfile.name} 👋</h1>
                            {JSON.parse(localStorage.getItem('parentalControls') || '{"enabled": false}').enabled && (
                                <span style={{
                                    background: 'rgba(74, 222, 128, 0.2)', color: 'var(--success)',
                                    fontSize: '0.6rem', fontWeight: 'bold', padding: '2px 8px',
                                    borderRadius: '4px', border: '1px solid var(--success)'
                                }}>
                                    SAFE MODE
                                </span>
                            )}
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Your daily balance.</p>
                    </div>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', width: '100%' }}>

                    {/* Core Stats */}
                    <ScoreWidget />
                    <StepCounterWidget />
                    <ActivityWidget />
                    <DietWidget />

                    {/* Quick Access Cards */}
                    <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <QuickLinkCard
                            title="Face Scan Wellness"
                            desc="Analyze stress & fatigue"
                            icon={<Camera size={24} color="#60A5FA" />}
                            color="rgba(96, 165, 250, 0.1)"
                            onClick={() => navigate('/facescan')}
                        />
                        <QuickLinkCard
                            title="Food Scanner"
                            desc="Analyze meal nutrition"
                            icon={<Camera size={24} color="#34D399" />} // Using green for food
                            color="rgba(52, 211, 153, 0.1)"
                            onClick={() => navigate('/foodscan')}
                        />
                        <QuickLinkCard
                            title="Wellness Shorts"
                            desc="Watch reels for focus"
                            icon={<Play size={24} color="#F472B6" />}
                            color="rgba(244, 114, 182, 0.1)"
                            onClick={() => navigate('/shorts')}
                        />
                    </div>

                    {/* Downloads Section */}
                    <div style={{
                        gridColumn: '1 / -1',
                        background: 'var(--bg-card)',
                        borderRadius: 'var(--radius-md)',
                        padding: '16px'
                    }}>
                        <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Download size={20} /> Downloads
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <DownloadItem platform="Browser Extension" icon={<ExternalLink size={16} />} href="/balance-ai-extension.zip" />
                            <DownloadItem platform="iOS App" icon={<ExternalLink size={16} />} href="#" />
                            <DownloadItem platform="Android App" icon={<ExternalLink size={16} />} href="/balance-ai.apk" />
                        </div>
                    </div>

                </div>

                {/* Footer Links */}
                <div style={{ marginTop: '32px', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '24px' }}>
                    <span onClick={() => navigate('/history')} style={footerLink}>History</span>
                    <span onClick={() => navigate('/ethical')} style={footerLink}>Ethical AI</span>
                    <span onClick={() => navigate('/profile')} style={footerLink}>Settings</span>
                </div>
            </div>
        </PageTransition>
    );
};

const QuickLinkCard = ({ title, desc, icon, color, onClick }) => (
    <div onClick={onClick} style={{
        background: 'var(--bg-card)', padding: '16px', borderRadius: '16px', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: '16px', transition: 'transform 0.1s'
    }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {icon}
        </div>
        <div>
            <h3 style={{ fontSize: '1.1rem' }}>{title}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{desc}</p>
        </div>
    </div>
);

const DownloadItem = ({ platform, icon, href }) => (
    <a href={href} download style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--bg-app)', borderRadius: '8px', cursor: 'pointer', textDecoration: 'none', color: 'inherit' }}>
        <span style={{ fontSize: '0.9rem' }}>{platform}</span>
        {icon}
    </a>
);

const footerLink = { fontSize: '0.9rem', color: 'var(--text-muted)', cursor: 'pointer', textDecoration: 'underline' };

export default DashboardPage;
