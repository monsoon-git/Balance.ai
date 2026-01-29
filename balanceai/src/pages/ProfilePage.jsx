import { useNavigate } from 'react-router-dom';
import { ChevronLeft, User, Calendar, Briefcase, Target, Utensils, Activity, Brain, Edit, Shield } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import Button from '../components/ui/Button';
import { useUser } from '../context/UserContext';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
    const navigate = useNavigate();
    const { userProfile, quizResults, wellnessScore, dbLoading } = useUser();
    const { logout, isAuthenticated } = useAuth();

    return (
        <PageTransition>
            {dbLoading && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: '9999', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
                    <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%' }} />
                </div>
            )}
            <div style={{ padding: '16px', maxWidth: '800px', margin: '0 auto', paddingBottom: '110px' }}>
                <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-muted)' }}>
                    <ChevronLeft size={20} /> Back
                </button>

                {/* Profile Header */}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{
                        width: '100px', height: '100px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--primary), #34D399)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 16px auto', fontSize: '2.5rem', color: 'white'
                    }}>
                        {userProfile.name?.charAt(0)?.toUpperCase() || 'G'}
                    </div>
                    <h1 style={{ fontSize: '1.8rem', marginBottom: '4px' }}>{userProfile.name}</h1>
                    <p style={{ color: 'var(--text-muted)' }}>{userProfile.occupation}</p>
                </div>

                {/* Wellness Score Card */}
                <div style={{
                    background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(52, 211, 153, 0.2))',
                    padding: '24px', borderRadius: '20px', marginBottom: '24px', textAlign: 'center'
                }}>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                        {wellnessScore || '--'}
                    </div>
                    <div style={{ color: 'var(--text-muted)' }}>Wellness Score</div>
                </div>

                {/* Profile Info Sections */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                    {/* Personal Info */}
                    <ProfileSection title="Personal Information">
                        <ProfileItem icon={<User size={18} />} label="Name" value={userProfile.name} />
                        <ProfileItem icon={<Calendar size={18} />} label="Age" value={`${userProfile.age} years old`} />
                        <ProfileItem icon={<User size={18} />} label="Gender" value={userProfile.gender} />
                        <ProfileItem icon={<Briefcase size={18} />} label="Occupation" value={userProfile.occupation} />
                    </ProfileSection>

                    {/* Fitness & Diet */}
                    <ProfileSection title="Fitness & Diet Goals">
                        <ProfileItem icon={<Target size={18} />} label="Fitness Goal" value={userProfile.fitnessGoal} />
                        <ProfileItem icon={<Utensils size={18} />} label="Diet Preference" value={userProfile.dietPref} />
                        <ProfileItem icon={<Activity size={18} />} label="Activity Level" value={userProfile.activityLevel} />
                    </ProfileSection>

                    {/* Quiz Results */}
                    <ProfileSection title="Wellness Assessment">
                        <ProfileItem icon={<Brain size={18} />} label="Stress Level" value={`${quizResults.stressLevel}/10`} />
                        <ProfileItem label="Sleep Quality" value={`${quizResults.sleepQuality}/10`} />
                        <ProfileItem label="Screen Time Risk" value={quizResults.screenTimeRisk} />
                    </ProfileSection>

                    {/* AI Plan Summary */}
                    {userProfile.aiPlan && (
                        <ProfileSection title="Your AI Plan">
                            <div style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                "{userProfile.aiPlan.insight}"
                            </div>
                        </ProfileSection>
                    )}

                </div>

                {/* Actions */}
                <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <Button onClick={() => navigate('/quiz')} style={{ flex: 1 }}>
                            Retake Quiz
                        </Button>
                        <Button onClick={() => navigate('/onboarding')} style={{ flex: 1 }}>
                            <Edit size={18} style={{ marginRight: '8px' }} /> Edit Profile
                        </Button>
                    </div>
                    <Button onClick={() => navigate('/parental-controls')} style={{ width: '100%' }}>
                        <Shield size={18} style={{ marginRight: '8px' }} /> Parental Controls
                    </Button>

                    {isAuthenticated ? (
                        <Button
                            onClick={async () => {
                                await logout();
                                navigate('/auth');
                            }}
                            style={{
                                width: '100%',
                                background: 'rgba(239, 68, 68, 0.1)',
                                color: 'var(--danger)',
                                border: '1px solid var(--danger)'
                            }}
                        >
                            Log Out
                        </Button>
                    ) : (
                        <Button onClick={() => navigate('/auth')} style={{ width: '100%' }}>
                            Sign In / Register
                        </Button>
                    )}
                </div>
            </div>
        </PageTransition>
    );
};

const ProfileSection = ({ title, children }) => (
    <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: '16px' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '16px', color: 'var(--primary)' }}>{title}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {children}
        </div>
    </div>
);

const ProfileItem = ({ icon, label, value }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)' }}>
            {icon}
            <span>{label}</span>
        </div>
        <div style={{ fontWeight: '500' }}>{value || 'Not set'}</div>
    </div>
);

export default ProfilePage;
