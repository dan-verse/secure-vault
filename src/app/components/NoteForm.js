'use client'; // This component handles browser states like loading indicators

import { useActionState, useEffect, useRef } from 'react';
import { createSecretNote } from '../../utils/actions';

export default function NoteForm() {
  // Binds the action to track execution states seamlessly
  const [state, formAction, isPending] = useActionState(createSecretNote, {
    success: false,
    error: null,
  });

  const formRef = useRef(null);

  // Clean-up Effect: When the database successfully saves the row, wipe the text input boxes clear
  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset();
    }
  }, [state.success]);

  return (
    <section className="mb-12 border border-neutral-900 bg-neutral-900/10 rounded-xl p-6">
      <h2 className="text-sm font-medium text-neutral-300 mb-4">Create Secure Log Entry</h2>
      
      <form ref={formRef} action={formAction} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="title" className="text-xs text-neutral-500 font-mono">ENTRY_TITLE</label>
          <input 
            type="text" 
            id="title" 
            name="title" 
            required
            disabled={isPending}
            className="bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-neutral-700 transition disabled:opacity-5"
            placeholder="e.g., API Configuration Logs"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="content" className="text-xs text-neutral-500 font-mono">SECURE_PAYLOAD</label>
          <textarea 
            id="content" 
            name="content" 
            required
            rows={3}
            disabled={isPending}
            className="bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-neutral-700 transition resize-none disabled:opacity-5"
            placeholder="Type confidential data records here..."
          />
        </div>

        {state.error && (
          <p className="text-xs text-red-400 font-mono">⚠️ Error: {state.error}</p>
        )}

        <button 
          type="submit" 
          disabled={isPending}
          className="mt-2 bg-neutral-100 text-neutral-950 text-xs font-medium tracking-wide h-9 rounded-lg hover:bg-neutral-200 transition duration-200 disabled:bg-neutral-800 disabled:text-neutral-500 flex items-center justify-center"
        >
          {isPending ? 'ENCRYPTING & COMMITTING...' : 'COMMIT TO POSTGRES'}
        </button>
      </form>
    </section>
  );
}