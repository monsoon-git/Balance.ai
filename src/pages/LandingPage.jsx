import { useNavigate } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageTransition from '../components/ui/PageTransition';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <PageTransition>
            <div style={{ padding: '16px', maxWidth: '1200px', margin: '0 auto' }}>

                {/* Hero Section */}
                <section style={{ textAlign: 'center', padding: '40px 0 60px' }}>
                    <Motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div style={{
                            display: 'inline-block',
                            padding: '8px 16px',
                            background: 'rgba(56, 189, 248, 0.1)',
                            borderRadius: '20px',
                            color: 'var(--primary)',
                            fontWeight: '600',
                            marginBottom: '24px',
                            fontSize: '0.85rem'
                        }}>
                            ✨ AI-Powered Digital Wellbeing
                        </div>

                        <h1 style={{
                            fontSize: 'clamp(2rem, 8vw, 3.5rem)',
                            fontWeight: '800',
                            lineHeight: 1.1,
                            marginBottom: '24px'
                        }}>
                            Balance your <br />
                            <span className="gradient-text">Mind, Body & Screen</span>
                        </h1>

                        <p style={{
                            fontSize: '1.1rem',
                            color: 'var(--text-muted)',
                            maxWidth: '600px',
                            margin: '0 auto 40px'
                        }}>
                            The first ethical AI platform designed to help you analyze your wellness, improve habits, and find digital balance.
                        </p>

                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Button onClick={() => navigate('/auth')}>Get Started</Button>
                            <Button variant="secondary" onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}>
                                Explore Features
                            </Button>
                        </div>
                    </Motion.div>
                </section>

                {/* Features Grid */}
                <section id="features" style={{ paddingBottom: '80px' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '20px'
                    }}>
                        <FeatureCard
                            title="Mental Wellness AI"
                            desc="Analyze your stress and mood with privacy-first AI assessments."
                            delay={0.2}
                        />
                        <FeatureCard
                            title="Digital Detox"
                            desc="Smart insights to help you balance screen time and real life."
                            delay={0.3}
                        />
                        <FeatureCard
                            title="Face Scan Health"
                            desc="Non-medical visual analysis for stress and fatigue indicators."
                            delay={0.4}
                        />
                    </div>
                </section>

                {/* App Download Section */}
                <section style={{
                    padding: '80px 24px',
                    background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.05), rgba(52, 211, 153, 0.05))',
                    borderRadius: '32px',
                    textAlign: 'center',
                    marginBottom: '80px',
                    border: '1px solid rgba(255,255,255,0.05)'
                }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px' }}>Take Balance AI <span className="gradient-text">On the Go</span></h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
                        Experience the full power of AI wellness tracking directly on your mobile device.
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <div style={{ textAlign: 'center' }}>
                            <Button
                                onClick={() => window.open('https://github.com', '_blank')}
                                style={{ padding: '16px 32px' }}
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px' }}>
                                    <path d="M17.523 15.3414C16.8906 15.3414 16.3789 15.8531 16.3789 16.4855V17.0605H15.8039C15.1714 17.0605 14.6597 17.5723 14.6597 18.2047C14.6597 18.8371 15.1714 19.3488 15.8039 19.3488H16.3789V19.9238C16.3789 20.5562 16.8906 21.068 17.523 21.068C18.1554 21.068 18.6672 20.5562 18.6672 19.9238V19.3488H19.2422C19.8746 19.3488 20.3863 18.8371 20.3863 18.2047C20.3863 17.5723 19.8746 17.0605 19.2422 17.0605H18.6672V16.4855C18.6672 15.8531 18.1554 15.3414 17.523 15.3414Z" />
                                    <path d="M12.4497 4.07727L13.5686 2.9584C13.881 2.64599 13.881 2.13945 13.5686 1.82704C13.2562 1.51462 12.7496 1.51462 12.4372 1.82704L11.1378 3.12644C10.7915 3.04278 10.4287 3 10.0535 3C9.67822 3 9.31548 3.04278 8.96919 3.12644L7.66981 1.82704C7.35741 1.51462 6.85085 1.51462 6.53844 1.82704C6.22602 2.13945 6.22602 2.64599 6.53844 2.9584L7.65731 4.07727C6.07172 5.0642 5 6.80413 5 8.79116V13.5824C5 13.5824 5.00004 13.5824 5.00004 13.5824V14.1574C5.00004 16.6905 7.05316 18.7437 9.58623 18.7437H11.3129C11.6444 17.3057 12.9157 16.2305 14.4442 16.2305H14.654V8.79116C14.654 6.80413 13.5823 5.0642 11.9967 4.07727H12.4497ZM8.3421 11.3157C7.88219 11.3157 7.50942 10.9429 7.50942 10.483C7.50942 10.0231 7.88219 9.65033 8.3421 9.65033C8.80201 9.65033 9.17478 10.0231 9.17478 10.483C9.17478 10.9429 8.80201 11.3157 8.3421 11.3157ZM12.3649 11.3157C11.905 11.3157 11.5322 10.9429 11.5322 10.483C11.5322 10.0231 11.905 9.65033 12.3649 9.65033C12.8248 9.65033 13.1976 10.0231 13.1976 10.483C13.1976 10.9429 12.8248 11.3157 12.3649 11.3157Z" />
                                </svg>
                                Download APK (v1.0)
                            </Button>
                            <p style={{ fontSize: '0.75rem', marginTop: '8px', color: 'var(--success)' }}>● Available for Android</p>
                        </div>
                        <div style={{ textAlign: 'center', opacity: 0.6 }}>
                            <Button variant="secondary" disabled style={{ padding: '16px 32px', cursor: 'not-allowed' }}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '8px' }}>
                                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .76-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91 1.65.07 2.89.67 3.65 1.77-1.37.83-1.63 2.72-.37 3.97 1.15 1.15 2.58 1.12 2.58 1.12z" />
                                    <path d="M13.23 5.4c.66-1 1.12-2.3 1.12-3.4 0-.15-.02-.29-.04-.42-1.1.04-2.43.73-3.22 1.66-.54.63-.96 1.6-.96 2.7 0 .15.02.3.06.44.11 0 .21.01.32.01.99 0 2.12-.59 2.72-1z" />
                                </svg>
                                App Store (iOS)
                            </Button>
                            <p style={{ fontSize: '0.75rem', marginTop: '8px', color: 'var(--text-muted)' }}>○ Coming Soon</p>
                        </div>
                    </div>
                </section>

            </div>
        </PageTransition>
    );
};

const FeatureCard = ({ title, desc, delay }) => (
    <Card delay={delay} className="hover:border-[var(--primary)] transition-colors">
        <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)' }}>{desc}</p>
    </Card>
);

export default LandingPage;
