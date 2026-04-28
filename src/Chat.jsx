import { useState, useOptimistic, useRef } from 'react'

function Chat() {
  const [messages, setMessages] = useState([
    { text: "Hello! How can I help you today?", sending: false, id: 1 },
  ])
  
  const formRef = useRef(null)

  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    messages,
    (state, newMessage) => [
      ...state,
      {
        text: newMessage,
        sending: true,
        id: Date.now()
      }
    ]
  )


  async function sendAction(formData) {
    const message = formData.get("message")
    if (!message) return

    // Clear form immediately
    formRef.current?.reset()

    // Add message optimistically
    addOptimisticMessage(message)

    // Simulate network delay
    await new Promise(res => setTimeout(res, 1500))

    // Real update after "network" success
    setMessages(prev => [
      ...prev,
      { text: message, sending: false, id: `CHAT-${Date.now()}` }
    ])
  }

  return (
    <div className="glass-container" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <header style={{ marginBottom: '1.5rem' }}>
        <h2>Global Chat</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Real-time updates with <code>useOptimistic</code>
        </p>
      </header>

      <div style={{ 
        height: '400px', 
        overflowY: 'auto', 
        padding: '1rem',
        background: 'rgba(0,0,0,0.2)',
        borderRadius: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        marginBottom: '1.5rem',
        border: '1px solid var(--glass-border)'
      }}>
        {optimisticMessages.map((msg) => (
          <div 
            key={msg.id} 
            style={{ 
              alignSelf: msg.id === 1 ? 'flex-start' : 'flex-end',
              background: msg.id === 1 ? 'rgba(255,255,255,0.05)' : 'var(--primary)',
              color: 'white',
              padding: '0.75rem 1rem',
              borderRadius: msg.id === 1 ? '16px 16px 16px 4px' : '16px 16px 4px 16px',
              maxWidth: '80%',
              opacity: msg.sending ? 0.7 : 1,
              transition: 'all 0.3s ease'
            }}
          >
            {msg.text}
            {msg.sending && (
              <div style={{ fontSize: '0.7rem', marginTop: '0.25rem', opacity: 0.8 }}>
                Sending...
              </div>
            )}
          </div>
        ))}
      </div>

      <form 
        ref={formRef}
        action={sendAction} 
        style={{ display: 'flex', gap: '0.5rem' }}
      >
        <input 
          name="message" 
          placeholder="Type a message..." 
          style={{ flexGrow: 1 }}
          autoComplete="off"
        />
        <button type="submit" className="btn btn-primary">
          Send
        </button>
      </form>
    </div>
  )
}

export default Chat
