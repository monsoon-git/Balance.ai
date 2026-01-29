/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { db } from '../services/database';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const { user, loading: authLoading } = useAuth();
    const [userProfile, setUserProfile] = useState({
        name: 'Guest',
        age: 18,
        gender: 'Not Specified',
        occupation: 'Student',
        experienceLevel: 'Beginner',
        activityLevel: 'Active',
        height: '',
        weight: '',
        dietGoal: 'Maintain',
        dietPref: 'Vegetarian',
        fitnessGoal: 'Lose Weight',
        aiPlan: null
    });

    const [quizResults, setQuizResults] = useState({
        stressLevel: 5,
        sleepQuality: 5,
        focusLevel: 5,
        screenTimeRisk: 'Moderate'
    });

    const [wellnessScore, setWellnessScore] = useState(null);
    const [dbLoading, setDbLoading] = useState(false);

    // Initial load from DB when user logs in
    useEffect(() => {
        if (authLoading) return; // Wait for initial auth check

        if (user) {
            const loadUserData = async () => {
                setDbLoading(true);
                try {
                    let profile = await db.getProfile(user.id);

                    // If no profile exists yet, create one from auth metadata (for first-time login)
                    if (!profile && user.user_metadata?.full_name) {
                        await db.updateProfile(user.id, {
                            name: user.user_metadata.full_name
                        });
                        profile = await db.getProfile(user.id);
                    }

                    if (profile) {
                        setUserProfile(prev => ({ ...prev, ...profile }));
                    }

                    const history = await db.getWellnessHistory(user.id);
                    if (history && history.length > 0) {
                        setWellnessScore(history[0].score);
                        setQuizResults({
                            stressLevel: history[0].stress_level,
                            sleepQuality: history[0].sleep_quality,
                            focusLevel: history[0].focus_level,
                            screenTimeRisk: history[0].screen_time_risk
                        });
                    }
                } catch (err) {
                    console.error("Error loading user data:", err);
                } finally {
                    setDbLoading(false);
                }
            };
            loadUserData();
        } else {
            // Reset to guest defaults ONLY if we are sure user is logged out (authLoading is false and user is null)
            setUserProfile({
                name: 'Guest',
                age: 18,
                gender: 'Not Specified',
                occupation: 'Student',
                experienceLevel: 'Beginner',
                activityLevel: 'Active',
                height: '',
                weight: '',
                dietGoal: 'Maintain',
                dietPref: 'Vegetarian',
                fitnessGoal: 'Lose Weight',
                aiPlan: null
            });
            setWellnessScore(null);
        }
    }, [user, authLoading]);

    const updateUser = useCallback(async (data) => {
        setUserProfile(prev => ({ ...prev, ...data }));
        if (user) {
            try {
                await db.updateProfile(user.id, data);
            } catch (err) {
                console.error("Error updating profile in DB:", err);
            }
        }
    }, [user]);

    const updateQuiz = useCallback((data) => {
        setQuizResults(prev => ({ ...prev, ...data }));
    }, []);

    const calculateWellness = useCallback(async () => {
        const mentalScore = (quizResults.stressLevel || 5) * 10;
        let screenScore = 50;
        if (quizResults.screenTimeRisk === 'Low') screenScore = 100;
        if (quizResults.screenTimeRisk === 'Moderate') screenScore = 60;
        if (quizResults.screenTimeRisk === 'High') screenScore = 30;

        const physicalScore = userProfile.activityLevel === 'Active' ? 90 : 60;
        const sleepScore = (quizResults.sleepQuality || 5) * 10;

        const total = (
            (mentalScore * 0.40) +
            (screenScore * 0.30) +
            (physicalScore * 0.20) +
            (sleepScore * 0.10)
        );

        const final = Math.round(total);
        setWellnessScore(final);

        if (user) {
            try {
                await db.saveWellnessScore(user.id, {
                    score: final,
                    stress_level: quizResults.stressLevel,
                    sleep_quality: quizResults.sleepQuality,
                    focus_level: quizResults.focusLevel,
                    screen_time_risk: quizResults.screenTimeRisk
                });
            } catch (err) {
                console.error("Error saving wellness score to DB:", err);
            }
        }

        return final;
    }, [quizResults, user, userProfile.activityLevel]);

    return (
        <UserContext.Provider value={{
            userProfile,
            updateUser,
            quizResults,
            updateQuiz,
            wellnessScore,
            calculateWellness,
            dbLoading: dbLoading || authLoading
        }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
