import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageTransition from '../components/ui/PageTransition';

const OnboardingPage = () => {
    const navigate = useNavigate();
    const { updateUser, userProfile } = useUser();

    const [formData, setFormData] = useState({
        age: userProfile.age || '',
        occupation: userProfile.occupation || 'Student',
        gender: userProfile.gender || 'Not Specified',
        height: userProfile.height || '',
        weight: userProfile.weight || '',
        dietGoal: userProfile.dietGoal || 'Maintain',
        dietPref: userProfile.dietPref || 'Vegetarian',
        fitnessGoal: userProfile.fitnessGoal || 'Lose Weight'
    });

    const isEditing = userProfile.name !== 'Guest';

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await updateUser(formData);
        navigate('/quiz');
    };

    return (
        <PageTransition>
            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '80vh', justifyContent: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '8px', textAlign: 'center' }}>
                    {isEditing ? 'Update Your Profile' : "Let's get to know you"}
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '32px', textAlign: 'center' }}>
                    {isEditing ? 'Keep your health data up to date.' : 'This helps our AI personalize your wellness plan.'}
                </p>

                <Card className="w-full max-w-md">
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px' }}>Age</label>
                                <input
                                    name="age"
                                    type="number"
                                    required
                                    value={formData.age}
                                    onChange={handleChange}
                                    style={inputStyle}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px' }}>Gender</label>
                                <select
                                    name="gender"
                                    value={formData.gender || 'Not Specified'}
                                    onChange={handleChange}
                                    style={inputStyle}
                                >
                                    <option value="Not Specified">Select...</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Non-Binary">Non-Binary</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px' }}>Occupation</label>
                            <select
                                name="occupation"
                                value={formData.occupation || 'Student'}
                                onChange={handleChange}
                                style={inputStyle}
                            >
                                <option value="Student">Student</option>
                                <option value="Private Job">Private Job / Corporate</option>
                                <option value="Government Service">Government Service</option>
                                <option value="Business">Business / Entrepreneur</option>
                                <option value="Housewife">Homemaker / Housewife</option>
                                <option value="Retired">Retired</option>
                                <option value="Freelancer">Freelancer</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px' }}>Height (cm)</label>
                            <input
                                name="height"
                                type="number"
                                value={formData.height}
                                onChange={handleChange}
                                placeholder="e.g. 175"
                                style={inputStyle}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px' }}>Weight (kg)</label>
                            <input
                                name="weight"
                                type="number"
                                value={formData.weight}
                                onChange={handleChange}
                                placeholder="e.g. 70"
                                style={inputStyle}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px' }}>Dietary Goal</label>
                                <select
                                    name="dietGoal"
                                    value={formData.dietGoal || 'Maintain'}
                                    onChange={handleChange}
                                    style={inputStyle}
                                >
                                    <option value="Lose Weight">Lose Weight</option>
                                    <option value="Maintain">Maintain Weight</option>
                                    <option value="Gain Muscle">Gain Muscle</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px' }}>Diet Preference</label>
                                <select
                                    name="dietPref"
                                    value={formData.dietPref || 'Vegetarian'}
                                    onChange={handleChange}
                                    style={inputStyle}
                                >
                                    <option value="Vegetarian">Vegetarian</option>
                                    <option value="Non-Vegetarian">Non-Vegetarian</option>
                                    <option value="Vegan">Vegan</option>
                                    <option value="Keto">Keto</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px' }}>Fitness Focus</label>
                            <select
                                name="fitnessGoal"
                                value={formData.fitnessGoal || 'Lose Weight'}
                                onChange={handleChange}
                                style={inputStyle}
                            >
                                <option value="Lose Weight">Lose Weight</option>
                                <option value="Build Muscle">Build Muscle</option>
                                <option value="Improve Endurance">Improve Endurance</option>
                                <option value="Flexibility">Flexibility</option>
                                <option value="Mental Focus">Mental Focus</option>
                            </select>
                        </div>

                        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                            <Button type="submit" style={{ flex: 1 }}>
                                {isEditing ? 'Save & Retake Quiz' : 'Save & Start Quiz'}
                            </Button>
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={async () => {
                                    await updateUser(formData);
                                    navigate(isEditing ? '/profile' : '/dashboard');
                                }}
                                style={{ flex: 1 }}
                            >
                                {isEditing ? 'Save & Exit' : 'Save & Skip Quiz'}
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </PageTransition>
    );
};

const inputStyle = {
    width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)',
    background: 'rgba(0,0,0,0.2)', border: '1px solid var(--bg-card-hover)', color: 'white'
};

export default OnboardingPage;
