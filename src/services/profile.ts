import { supabase } from "../lib/supabase";

export async function getProfile(userId: string) {
    const { data, error } = await supabase!
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

    if (error) throw error;

    return data;
}

export async function updateProfile(userId: string, profile: any) {
    const { data, error } = await supabase!
        .from("profiles")
        .upsert({
            id: userId,
            ...profile,
        })
        .select()
        .single();

    if (error) throw error;

    return data;
}