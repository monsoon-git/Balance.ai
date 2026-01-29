/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../services/supabase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check active session on mount
        const initAuth = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            setUser(session?.user ?? null);
            setLoading(false);
        };

        initAuth();

        // Listen for changes on auth state (login, logout, etc.)
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const login = useCallback(async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });
        if (error) throw error;
        return data.user;
    }, []);

    const loginWithOtp = useCallback(async (email) => {
        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: window.location.origin
            }
        });
        if (error) {
            console.error("Supabase Email Error:", error);
            if (error.status === 429) throw new Error("Email rate limit exceeded.");
            // A 500 error here usually means the Dashboard SMTP settings are incorrect.
            throw error;
        }
    }, []);

    const verifyOtp = useCallback(async (email, token) => {
        const types = ['magiclink', 'email', 'signup'];
        let lastError = null;

        for (const type of types) {
            const { data, error } = await supabase.auth.verifyOtp({ email, token, type });
            if (!error) return data.user;
            lastError = error;
        }
        throw lastError;
    }, []);

    const sendPasswordResetEmail = useCallback(async (email) => {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) {
            console.error("Reset Email Error:", error);
            if (error.status === 429) {
                throw new Error("Reset link rate limit exceeded. Please wait a few minutes.");
            }
            throw error;
        }
    }, []);

    const updatePassword = useCallback(async (newPassword) => {
        const { error } = await supabase.auth.updateUser({ password: newPassword });
        if (error) throw error;
    }, []);

    const register = useCallback(async (email, password, name) => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: name,
                },
            },
        });
        if (error) throw error;
        return data.user;
    }, []);

    const logout = useCallback(async () => {
        await supabase.auth.signOut();
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{
            user, loading, login, loginWithOtp, verifyOtp,
            sendPasswordResetEmail, updatePassword,
            register, logout, isAuthenticated: !!user
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
