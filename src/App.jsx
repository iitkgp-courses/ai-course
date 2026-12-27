import { useEffect, useState } from 'react'
import { supabase } from './lib/supabaseClient'
import './App.css'

// Shown until the database answers, or if it cannot be reached.
const sampleFaqs = [
  {
    question: 'Where is my order?',
    answer:
      'Sample order NH-2041 left the Nimbus warehouse yesterday and is due in Pune in three days.',
  },
  {
    question: 'How do I return an item?',
    answer:
      'Fictional returns are accepted within 14 days. A practice return code is RETURN-DEMO.',
  },
  {
    question: 'When is the help desk open?',
    answer: 'The sample desk is open 9am to 6pm IST, Monday to Saturday.',
  },
]

const starter = [
  {
    from: 'sahaay',
    text: 'Hello, I am Sahaay. Ask about an order, a return, or desk hours. These replies are practice text.',
  },
]

function replyFor(text, faqs) {
  const found = faqs.find((item) =>
    text.toLowerCase().includes(item.question.toLowerCase().slice(0, 12)),
  )
  if (found) return found.answer
  return 'Thanks for the message. This demo can only answer the sample questions on the cards.'
}

function App() {
  const [messages, setMessages] = useState(starter)
  const [draft, setDraft] = useState('')
  const [faqs, setFaqs] = useState(sampleFaqs)

  useEffect(() => {
    if (!supabase) return
    supabase
      .from('faqs')
      .select('id, question, answer')
      .order('id')
      .then(({ data, error }) => {
        if (error) console.error('Could not load FAQs:', error)
        else setFaqs(data)
      })
  }, [])

  function send(text) {
    const trimmed = text.trim()
    if (!trimmed) return
    setMessages((current) => [
      ...current,
      { from: 'you', text: trimmed },
      { from: 'sahaay', text: replyFor(trimmed, faqs) },
    ])
    setDraft('')
  }

  return (
    <main className="page">
      <header className="top">
        <div>
          <p className="brand">Sahaay</p>
          <h1>Customer support demo</h1>
          <p className="intro">
            A practice desk for the fictional shop Nimbus Home Goods. Nothing
            here is a real customer, order, or agent.
          </p>
        </div>
        <p className="demo-label">Demo data</p>
      </header>

      <section className="faqs" aria-label="Sample questions">
        {faqs.map((item) => (
          <button
            key={item.question}
            type="button"
            className="card"
            onClick={() => send(item.question)}
          >
            <span>Sample FAQ</span>
            <strong>{item.question}</strong>
          </button>
        ))}
      </section>

      <section className="chat" aria-label="Chat">
        <div className="log">
          {messages.map((message, index) => (
            <p key={index} className={message.from}>
              <span>{message.from === 'you' ? 'You' : 'Sahaay'}</span>
              {message.text}
            </p>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            send(draft)
          }}
        >
          <label htmlFor="message">Message</label>
          <input
            id="message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Type a practice question"
          />
          <button type="submit">Send</button>
        </form>
      </section>
    </main>
  )
}

export default App
