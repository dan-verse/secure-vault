import {supabase} from '../utils/supabase';
import NoteForm from './components/NoteForm';

export default async function Home() {
  let notes = [];
  let errorMessage = null;

  try {
    //Fetch data from the 'secret_notes' table asynchronously
    const {data, error} = await supabase
    .from('secret_notes')
    .select('id, title, content, created_at')
    .order('created_at', {ascending: false});

    if (error) {
      throw new Error(error.message);
    }

    notes = data;
  } catch (err) {
    errorMessage = err.Message;
  }

  //Error presentation Layer
  if (errorMessage) {
    return (
      <main className="min-h-screen bg-neutral-950 flex items-center justify-center p-6">
        <div className="border border-red-900/40 bg-red-950/10 rounded-xl p-6 max-w-md w-full text-center">
          <h2 className="text-red-400 font-medium mb-1">System Feed Error</h2>
          <p className="text-neutral-500 text-sm font-mono">{errorMessage}</p>
        </div>
      </main>
    )
  }

  // Core Dashboard Presentation Layer
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 p-8 antialiased">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Architecture */}
        <header className="mb-12 border-b border-neutral-900 pb-6 flex justify-between items-end">
          <div>
            <h1 className="text-xl font-medium tracking-tight text-neutral-200">Secure Vault</h1>
            <p className="text-neutral-500 text-xs mt-1">Direct Server-Side Postgres Stream</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-mono text-neutral-400">Live Connection</span>
          </div>
        </header>

        <NoteForm />

        {/* Notes Data Grid Integration */}
        {notes.length === 0 ? (
          <p className="text-neutral-500 text-sm italic font-mono">No secure records found in table cluster.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {notes.map((note) => (
              <article 
                key={note.id} 
                className="border border-neutral-900 bg-neutral-900/20 rounded-xl p-6 hover:border-neutral-800 transition duration-300 flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-base font-medium text-neutral-300 mb-2">{note.title}</h2>
                  <p className="text-neutral-400 text-sm leading-relaxed">{note.content}</p>
                </div>
                
                {/* Metadata Footer Block */}
                <div className="mt-8 pt-4 border-t border-neutral-900/60 flex justify-between items-center text-[11px] font-mono text-neutral-500">
                  <span>RECORD_ID: {note.id}</span>
                  <span>{new Date(note.created_at).toLocaleDateString()}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}