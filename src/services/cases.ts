import { supabase } from "../lib/supabase";

export async function getCases(userId: string) {
    const { data, error } = await supabase!
        .from("cases")
        .select(`
      *,
      schemes(*)
    `)
        .eq("user_id", userId);

    if (error) throw error;

    return data;
}

export async function createCase(caseData: any) {
    const { data, error } = await supabase!
        .from("cases")
        .insert(caseData)
        .select()
        .single();

    if (error) throw error;

    return data;
}