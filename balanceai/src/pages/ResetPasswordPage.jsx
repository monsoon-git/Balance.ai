import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, CheckCircle, AlertTriangle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageTransition from '../components/ui/PageTransition';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../services/supabase';

const ResetPasswordPage = () => {
    const navigate = useNavigate();
    const { updatePassword } = useAuth();

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [sessionLoading, setSessionLoading] = useState(true);

    useEffect(() => {
        // Supabase password reset link includes a temporary session
        // We need to wait for it to be active
        const checkSession = async () => {
            const { data } = await supabase.auth.getSession();
            if (!data.session) {
                setError("You must use the reset link from your email to visit this page.");
            }
            setSessionLoading(false);
        };
        checkSession();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return setError("Passwords do not match.");
        }
        if (password.length < 6) {
            return setError("Password must be at least 6 characters.");
        }

        setLoading(true);
        setError('');

        try {
            await updatePassword(password);
            setSuccess(true);
        } catch (err) {
            setError(err.message || 'Failed to update password.');
        } finally {
            setLoading(false);
        }
    };

    if (sessionLoading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
                <p>Verifying link...</p>
            </div>
        );
    }

    if (success) {
        return (
            <PageTransition>
                <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                    <Card className="w-full max-w-md" style={{ textAlign: 'center' }}>
                        <CheckCircle size={64} color="var(--success)" style={{ margin: '0 auto 24px auto' }} />
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>Password Saved</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
                            Your password has been updated successfully.
                        </p>
                        <Button onClick={() => navigate('/auth')} style={{ width: '100%' }}>
                            Sign In Now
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
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <Lock size={48} color="var(--primary)" style={{ margin: '0 auto 16px auto' }} />
                        <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>New Password</h2>
                        <p style={{ color: 'var(--text-muted)' }}>
                            Choose a secure password for your account.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>New Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                required
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                style={inputStyle}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Confirm Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                required
                                value={confirmPassword}
                                onChange={e => setConfirmPassword(e.target.value)}
                                style={inputStyle}
                            />
                        </div>

                        {error && (
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--danger)', fontSize: '0.9rem', background: 'rgba(239, 68, 68, 0.1)', padding: '12px', borderRadius: '8px' }}>
                                <AlertTriangle size={16} />
                                {error}
                            </div>
                        )}

                        <Button type="submit" disabled={loading || !!error && !password} style={{ marginTop: '16px' }}>
                            {loading ? 'Saving...' : 'Update Password'}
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

export default ResetPasswordPage;
