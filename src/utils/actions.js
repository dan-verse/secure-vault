'use server'

import {supabase} from './supabase';
import {revalidatePath} from 'next/cache';

export async function createSecretNote(prevState, formData) {
    //Extract raw data strings out of the native browser form submission object
    const title = formData.get('title');
    const content = formData.get('content');

    //Important Guardrail
    if (!title.trim() || !content.trim()) {
        return { success: false, error: "Fields cannot be empty." };
    }

    try {
        //Push the clean data payload directly into your Postgres table
        const {error} = await supabase
        .from('secret_notes')
        .insert([
            {title: title, content: content}
        ]);

        if (error) throw new Error(error.message);

        //Critical Step: Tell Next.js to clear it's internal page cache and fetch fresh database rows
        revalidatePath('/');
        return { success: true, error: null };

    } catch (err) {
        return { success: false, error: err.message };
    }
}