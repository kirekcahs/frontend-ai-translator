import { useEffect, useRef, useState } from 'react'
import { translate, SAMPLE_WORDS } from '../data/dictionary.js'

function UserBubble({ text }) {
  return (
    <div className="msg-row user">
      <div className="bubble">{text}</div>
    </div>
  )
}

function BotBubble({ glyph, result }) {
  return (
    <div className="msg-row bot">
      <div className="avatar" aria-hidden="true">{glyph}</div>
      <div className="bubble">
        {result.found ? (
          <>
            <div className="bubble-target">{result.target}</div>
            <div className="bubble-phon">/{result.ipa}/</div>
          </>
        ) : (
          <div className="bubble-note">
            Not in this demo dictionary yet — try one of the words listed below the input.
          </div>
        )}
      </div>
    </div>
  )
}

function TypingBubble({ glyph }) {
  return (
    <div className="msg-row bot typing" aria-label="Translating">
      <div className="avatar" aria-hidden="true">{glyph}</div>
      <div className="bubble">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </div>
    </div>
  )
}

export default function ChatScreen({ language, onBack }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, loading])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    const word = input.trim()
    if (!word || loading) return

    setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'user', text: word }])
    setInput('')
    setLoading(true)

    const result = await translate(word, language.code)

    setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'bot', result }])
    setLoading(false)
    inputRef.current?.focus()
  }

  return (
    <section className="screen chat-screen">
      <header className="chat-header">
        <button type="button" className="back-btn" onClick={onBack} aria-label="Choose another language">
          ←
        </button>
        <div className="chat-heading">
          <span className="lang-name">{language.native}</span>
          <span className="lang-sub">Type a word to translate it</span>
        </div>
      </header>

      <div className="entries" role="log" aria-live="polite">
        {messages.length === 0 && !loading && (
          <p className="empty-state">
            Type a word below and press Translate to start the conversation.
          </p>
        )}

        {messages.map((m) =>
          m.role === 'user' ? (
            <UserBubble key={m.id} text={m.text} />
          ) : (
            <BotBubble key={m.id} glyph={language.glyph} result={m.result} />
          )
        )}

        {loading && <TypingBubble glyph={language.glyph} />}
        <div ref={endRef} />
      </div>

      <form className="input-row" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a word in English…"
          autoComplete="off"
        />
        <button type="submit" className="translate-btn" disabled={loading || !input.trim()}>
          Translate
        </button>
      </form>
      <p className="hint">Demo dictionary: {SAMPLE_WORDS.join(', ')}</p>
    </section>
  )
}
