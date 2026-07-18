import { supabase } from "../lib/supabase";

export async function getDocuments(caseId: string) {
    const { data, error } = await supabase!
        .from("case_documents")
        .select("*")
        .eq("case_id", caseId);

    if (error) throw error;

    return data;
}

export async function addDocument(document: any) {
    const { data, error } = await supabase!
        .from("case_documents")
        .insert(document)
        .select()
        .single();

    if (error) throw error;

    return data;
}