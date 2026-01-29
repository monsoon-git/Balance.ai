import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageTransition from '../components/ui/PageTransition';
import { useAuth } from '../context/AuthContext';
import { useUser } from '../context/UserContext';

const AuthPage = () => {
    const navigate = useNavigate();
    const { login, register, loginWithOtp, verifyOtp } = useAuth();
    const { updateUser } = useUser();

    const [isLogin, setIsLogin] = useState(true);
    const [useOtp, setUseOtp] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        otpToken: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccessMsg('');

        try {
            if (isLogin) {
                if (useOtp) {
                    if (otpSent) {
                        await verifyOtp(formData.email, formData.otpToken);
                        navigate('/dashboard');
                    } else {
                        await loginWithOtp(formData.email);
                        setOtpSent(true);
                        setSuccessMsg('Check your email for the verification code!');
                    }
                } else {
                    await login(formData.email, formData.password);
                    navigate('/dashboard');
                }
            } else {
                // Register
                const newUser = await register(formData.email, formData.password, formData.name);
                if (newUser && newUser.identities?.length > 0) {
                    setSuccessMsg('Registration successful! Please check your email to confirm then Sign In.');
                } else if (newUser) {
                    navigate('/onboarding');
                } else {
                    setSuccessMsg('Registration successful! Please check your email to confirm.');
                }
            }
        } catch (err) {
            let userFriendlyError = err.message || err.toString();
            if (userFriendlyError.includes('500') || userFriendlyError.includes('Error sending')) {
                userFriendlyError = "Server Error (500): Please check your Supabase Dashboard SMTP settings or email rate limits.";
            }
            setError(userFriendlyError);
        } finally {
            setLoading(false);
        }
    };

    return (
        <PageTransition>
            <div style={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px'
            }}>
                <Card className="w-full max-w-md">
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>
                            {isLogin ? (otpSent ? 'Verify OTP' : 'Welcome Back') : 'Create Account'}
                        </h2>
                        <p style={{ color: 'var(--text-muted)' }}>
                            {otpSent ? 'Enter the code sent to your email' : (isLogin ? 'Sign in to access your wellness plan' : 'Join Balance AI today')}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {!isLogin && !otpSent && (
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    style={inputStyle}
                                />
                            </div>
                        )}

                        {!otpSent && (
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Email</label>
                                <input
                                    type="email"
                                    placeholder="you@example.com"
                                    required
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    style={inputStyle}
                                />
                            </div>
                        )}

                        {isLogin && !useOtp && !otpSent && (
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Password</label>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    required
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    style={inputStyle}
                                />
                            </div>
                        )}

                        {!isLogin && (
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Create Password</label>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    required
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    style={inputStyle}
                                />
                            </div>
                        )}

                        {otpSent && (
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Verification Code</label>
                                <input
                                    type="text"
                                    placeholder="123456"
                                    required
                                    value={formData.otpToken}
                                    onChange={e => setFormData({ ...formData, otpToken: e.target.value })}
                                    style={inputStyle}
                                />
                            </div>
                        )}

                        {error && (
                            <div style={{ color: 'var(--danger)', fontSize: '0.9rem', textAlign: 'center' }}>
                                {error}
                            </div>
                        )}

                        {successMsg && (
                            <div style={{ color: 'var(--success)', fontSize: '0.9rem', textAlign: 'center' }}>
                                {successMsg}
                            </div>
                        )}

                        {isLogin && !useOtp && !otpSent && (
                            <div style={{ textAlign: 'right', marginTop: '-12px' }}>
                                <span onClick={() => navigate('/forgot-password')} style={{ fontSize: '0.85rem', color: 'var(--primary)', cursor: 'pointer' }}>
                                    Forgot Password?
                                </span>
                            </div>
                        )}

                        <Button type="submit" disabled={loading} style={{ marginTop: '16px' }}>
                            {loading ? 'Processing...' : (
                                otpSent ? 'Verify Code' : (isLogin ? (useOtp ? 'Send OTP Code' : 'Sign In') : 'Register')
                            )}
                        </Button>
                    </form>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '24px' }}>
                        {isLogin && !otpSent && (
                            <button
                                onClick={() => { setUseOtp(!useOtp); setError(''); }}
                                style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.9rem' }}
                            >
                                {useOtp ? 'Use Password instead' : 'Sign In with OTP code'}
                            </button>
                        )}

                        <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                            <span
                                onClick={() => { setIsLogin(!isLogin); setError(''); setOtpSent(false); setSuccessMsg(''); }}
                                style={{ color: 'var(--primary)', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                {isLogin ? 'Sign up' : 'Log in'}
                            </span>
                        </p>
                    </div>
                </Card>
            </div>
        </PageTransition>
    );
};

const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: 'var(--radius-sm)',
    background: 'rgba(0,0,0,0.2)',
    border: '1px solid var(--bg-card-hover)',
    color: 'white',
    outline: 'none'
};

export default AuthPage;
