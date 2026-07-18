import { supabase } from "../lib/supabase";

export async function getForm(caseId: string) {
    const { data, error } = await supabase!
        .from("case_forms")
        .select("*")
        .eq("case_id", caseId)
        .single();

    if (error) throw error;

    return data;
}

export async function saveForm(form: any) {
    const { data, error } = await supabase!
        .from("case_forms")
        .upsert(form)
        .select()
        .single();

    if (error) throw error;

    return data;
}