import { supabase } from './supabase';

export const db = {
    // User Profile
    async getProfile(userId) {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();
        if (error && error.code !== 'PGRST116') throw error;

        if (!data) return null;

        // Map snake_case from DB to camelCase for App
        return {
            id: data.id,
            name: data.name,
            age: data.age,
            gender: data.gender,
            occupation: data.occupation,
            experienceLevel: data.experience_level,
            activityLevel: data.activity_level,
            height: data.height,
            weight: data.weight,
            dietGoal: data.diet_goal,
            dietPref: data.diet_pref,
            fitnessGoal: data.fitness_goal,
            aiPlan: data.ai_plan
        };
    },

    async updateProfile(userId, updates) {
        // Map camelCase from App to snake_case for DB
        const mapped = {};
        if (updates.name !== undefined) mapped.name = updates.name;
        if (updates.age !== undefined) mapped.age = updates.age;
        if (updates.gender !== undefined) mapped.gender = updates.gender;
        if (updates.occupation !== undefined) mapped.occupation = updates.occupation;
        if (updates.experienceLevel !== undefined) mapped.experience_level = updates.experienceLevel;
        if (updates.activityLevel !== undefined) mapped.activity_level = updates.activityLevel;
        if (updates.height !== undefined) mapped.height = updates.height;
        if (updates.weight !== undefined) mapped.weight = updates.weight;
        if (updates.dietGoal !== undefined) mapped.diet_goal = updates.dietGoal;
        if (updates.dietPref !== undefined) mapped.diet_pref = updates.dietPref;
        if (updates.fitnessGoal !== undefined) mapped.fitness_goal = updates.fitnessGoal;
        if (updates.aiPlan !== undefined) mapped.ai_plan = updates.aiPlan;

        const { data, error } = await supabase
            .from('profiles')
            .upsert({ id: userId, ...mapped, updated_at: new Date() });
        if (error) throw error;
        return data;
    },

    // Wellness History
    async saveWellnessScore(userId, scoreData) {
        const { data, error } = await supabase
            .from('wellness_history')
            .insert([{ user_id: userId, ...scoreData, created_at: new Date() }]);
        if (error) throw error;
        return data;
    },

    async getWellnessHistory(userId) {
        const { data, error } = await supabase
            .from('wellness_history')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .limit(7);
        if (error) throw error;
        return data;
    },

    async saveFaceScan(userId, result) {
        const { data, error } = await supabase
            .from('face_scans')
            .insert([{ user_id: userId, result, created_at: new Date() }]);
        if (error) throw error;
        return data;
    },

    async getFaceScans(userId) {
        const { data, error } = await supabase
            .from('face_scans')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .limit(5);
        if (error) throw error;
        return data;
    },

    // Food Scans
    async saveFoodScan(userId, result) {
        const { data, error } = await supabase
            .from('food_scans')
            .insert([{ user_id: userId, result, created_at: new Date() }]);
        if (error) throw error;
        return data;
    },

    async getFoodScans(userId) {
        const { data, error } = await supabase
            .from('food_scans')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .limit(5);
        if (error) throw error;
        return data;
    },

    // Daily Activities
    async syncDailyActivity(userId, date, activityData) {
        const { data, error } = await supabase
            .from('activities')
            .upsert({ user_id: userId, date, ...activityData });
        if (error) throw error;
        return data;
    }
};
