import { useState, useRef } from 'react';

export default function Home() {
  const [mode, setMode] = useState('individual');
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const users = [
    {
      id: 'maria',
      name: 'Maria Romano',
      emoji: '👩‍💼',
      tagline: '2 gatti con patologie',
      prompt: 'Sei Maria Romano, 48 anni, manager. Hai 2 gatti con patologie croniche. Sei pragmatica, vuoi dati. Parli in modo diretto.'
    },
    {
      id: 'laura',
      name: 'Laura Ferretti',
      emoji: '🎨',
      tagline: 'Cane con gastroenteriti',
      prompt: 'Sei Laura Ferretti, 35 anni, designer. Rocky ha gastroenteriti ricorrenti. Sei frustrata. Parli con energia, usi maiuscole.'
    },
    {
      id: 'giulia',
      name: 'Giulia Martini',
      emoji: '🤗',
      tagline: 'Primo cane, ansia',
      prompt: 'Sei Giulia Martini, 29 anni. Bella è il tuo primo cane. Sei MOLTO ansiosa. Cerchi validazione.'
    },
    {
      id: 'roberto',
      name: 'Roberto Colombo',
      emoji: '👨‍💼',
      tagline: 'Scettico online',
      prompt: 'Sei Roberto Colombo, 52 anni, commercialista. Sei scettico verso online. Usi "mah", "vediamo".'
    },
    {
      id: 'marco',
      name: 'Marco Rossi',
      emoji: '💪',
      tagline: 'Budget limitato',
      prompt: 'Sei Marco Rossi, 31 anni, budget limitato. Cerchi info GRATUITE. Parli con umiltà.'
    }
  ];

  const send = async () => {
    if (!input.trim()) return;
    
    setMessages(m => [...m, { role: 'user', content: input }]);
    setInput('');
    setLoading(true);

    try {
      if (mode === 'individual' && selectedUser) {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: selectedUser.prompt, message: input })
        });
        const data = await res.json();
        setMessages(m => [...m, { role: 'assistant', content: data.response, user: selectedUser }]);
      } else if (mode === 'focus-group' && selectedUsers.length) {
        for (const uid of selectedUsers) {
          const u = users.find(x => x.id === uid);
          const res = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: u.prompt, message: input })
          });
          const data = await res.json();
          setMessages(m => [...m, { role: 'assistant', content: data.response, user: u }]);
        }
      }
    } catch (err) {
      setMessages(m => [...m, { role: 'assistant', content: `Errore: ${err.message}` }]);
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #EFF6FF, #FDF4FF, #FFF1F2)', padding: '1rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>🎯 Synthetic Users Tool</h1>
          <p style={{ color: '#666' }}>Multimodale - Focus Group & Interviste</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <button
            onClick={() => { setMode('individual'); setSelectedUsers([]); setMessages([]); }}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '500',
              background: mode === 'individual' ? '#3B82F6' : 'white',
              color: mode === 'individual' ? 'white' : '#374151',
              boxShadow: mode === 'individual' ? '0 4px 6px rgba(0,0,0,0.1)' : 'none'
            }}
          >
            👤 Individuale
          </button>
          <button
            onClick={() => { setMode('focus-group'); setSelectedUser(null); setMessages([]); }}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '500',
              background: mode === 'focus-group' ? '#9333EA' : 'white',
              color: mode === 'focus-group' ? 'white' : '#374151',
              boxShadow: mode === 'focus-group' ? '0 4px 6px rgba(0,0,0,0.1)' : 'none'
            }}
          >
            👥 Focus Group
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
          
          <div style={{ background: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '1.5rem' }}>
            <h2 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>
              {mode === 'individual' ? 'Seleziona Utente' : `Partecipanti (${selectedUsers.length})`}
            </h2>
            
            {users.map(u => (
              <div
                key={u.id}
                onClick={() => {
                  if (mode === 'individual') { setSelectedUser(u); setMessages([]); }
                  else { setSelectedUsers(p => p.includes(u.id) ? p.filter(i => i !== u.id) : [...p, u.id]); }
                }}
                style={{
                  padding: '1rem',
                  marginBottom: '0.75rem',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  background: (mode === 'individual' && selectedUser?.id === u.id) || (mode === 'focus-group' && selectedUsers.includes(u.id))
                    ? '#3B82F6'
                    : '#F9FAFB',
                  color: (mode === 'individual' && selectedUser?.id === u.id) || (mode === 'focus-group' && selectedUsers.includes(u.id))
                    ? 'white'
                    : 'black',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <div style={{ fontSize: '2rem' }}>{u.emoji}</div>
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>{u.name}</div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>{u.tagline}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', height: '600px' }}>
            
            {(mode === 'individual' && !selectedUser) || (mode === 'focus-group' && !selectedUsers.length) ? (
              <div style={{ padding: '3rem', textAlign: 'center', margin: 'auto' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👈</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Seleziona utente/i</h3>
              </div>
            ) : (
              <>
                <div style={{ background: mode === 'individual' ? '#3B82F6' : '#9333EA', color: 'white', padding: '1rem', borderRadius: '1rem 1rem 0 0' }}>
                  <h3 style={{ fontWeight: 'bold' }}>
                    {mode === 'individual' ? selectedUser.name : 'Focus Group'}
                  </h3>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
                  {messages.map((m, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', marginBottom: '1rem' }}>
                      <div style={{ maxWidth: '80%' }}>
                        {m.user && (
                          <div style={{ fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>
                            {m.user.emoji} {m.user.name}
                          </div>
                        )}
                        <div style={{
                          padding: '0.75rem',
                          borderRadius: '0.5rem',
                          background: m.role === 'user' ? '#3B82F6' : '#F3F4F6',
                          color: m.role === 'user' ? 'white' : 'black',
                          fontSize: '0.875rem'
                        }}>
                          {m.content}
                        </div>
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                      <div style={{ background: '#F3F4F6', padding: '0.75rem', borderRadius: '0.5rem', fontSize: '0.875rem' }}>
                        ⏳ Pensando...
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ borderTop: '1px solid #E5E7EB', padding: '1rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyPress={e => e.key === 'Enter' && send()}
                      placeholder="Scrivi un messaggio..."
                      style={{
                        flex: 1,
                        padding: '0.5rem 1rem',
                        border: '1px solid #D1D5DB',
                        borderRadius: '0.5rem',
                        outline: 'none'
                      }}
                    />
                    <button
                      onClick={send}
                      disabled={!input.trim() || loading}
                      style={{
                        background: '#3B82F6',
                        color: 'white',
                        padding: '0.5rem 1.5rem',
                        borderRadius: '0.5rem',
                        border: 'none',
                        cursor: input.trim() && !loading ? 'pointer' : 'not-allowed',
                        opacity: input.trim() && !loading ? 1 : 0.5
                      }}
                    >
                      Invia
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
