import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail, Lock, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageTransition from '../components/ui/PageTransition';
import { useAuth } from '../context/AuthContext';

const ForgotPasswordPage = () => {
    const navigate = useNavigate();
    const { sendPasswordResetEmail } = useAuth();

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await sendPasswordResetEmail(email);
            setSuccess(true);
        } catch (err) {
            setError(err.message || 'Failed to send reset email.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <PageTransition>
                <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                    <Card className="w-full max-w-md" style={{ textAlign: 'center' }}>
                        <CheckCircle size={64} color="var(--success)" style={{ margin: '0 auto 24px auto' }} />
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>Check Your Email</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
                            We have sent a password reset link to <strong>{email}</strong>.
                        </p>
                        <Button onClick={() => navigate('/auth')} style={{ width: '100%' }}>
                            Back to Login
                        </Button>
                    </Card>
                </div>
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                <Card className="w-full max-w-md">
                    <button onClick={() => navigate('/auth')} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
                        <ChevronLeft size={20} /> Back to Login
                    </button>

                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Reset Password</h2>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Enter your email and we'll send you a link to reset your password.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
                                <input
                                    type="email"
                                    placeholder="you@example.com"
                                    required
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    style={{ ...inputStyle, paddingLeft: '48px' }}
                                />
                            </div>
                        </div>

                        {error && (
                            <div style={{ color: 'var(--danger)', fontSize: '0.9rem', textAlign: 'center' }}>
                                {error}
                            </div>
                        )}

                        <Button type="submit" disabled={loading} style={{ marginTop: '16px' }}>
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </Button>
                    </form>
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

export default ForgotPasswordPage;
