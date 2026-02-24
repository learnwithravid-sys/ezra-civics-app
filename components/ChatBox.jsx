'use client'

import { useState, useEffect, useRef } from 'react'

// ============================================================
// Avatar Persona Configuration
// Images stored in /public/avatars/ (extracted from base64 artifact)
// Order: by historical importance (see PROJECT_MASTER_BLUEPRINT.md)
// ============================================================
const AVATARS = {
  farmer:   { src: '/avatars/farmer.png',    label: 'עזרא 🌾' },
  bengurion:{ src: '/avatars/bengurion.png',  label: 'דוד 🇮🇱' },
  herzl:    { src: '/avatars/herzl.png',      label: 'בני ✡️' },
  golda:    { src: '/avatars/golda.png',      label: 'גולדה ☕' },
  weizmann: { src: '/avatars/weizmann.png',   label: 'חיים 🔬' },
  rabin:    { src: '/avatars/rabin.png',      label: 'יצחק ☮️' },
  peres:    { src: '/avatars/peres.png',      label: 'שמעון 🌍' },
  begin:    { src: '/avatars/begin.png',      label: 'מנחם 🕊️' },
  dayan:    { src: '/avatars/dayan.png',      label: 'משה ⚔️' },
  sharon:   { src: '/avatars/sharon.png',     label: 'אריק 🏔️' },
  ruvi:     { src: '/avatars/ruvi.png',       label: 'רובי 🎓' },
}

// ============================================================
// Background Themes
// ============================================================
const THEMES = {
  def:  { bg: 'linear-gradient(180deg,#eef2ff,#e8ecf5 40%,#f1f5f9)', label: 'כחול-לבן', dark: false },
  warm: { bg: 'linear-gradient(180deg,#fef7ed,#fef0dc 40%,#fdf6ee)', label: 'חמים', dark: false },
  grn:  { bg: 'linear-gradient(180deg,#ecfdf5,#d1fae5 40%,#f0fdf4)', label: 'ירוק', dark: false },
  nite: { bg: 'linear-gradient(180deg,#1e293b,#0f172a 40%,#1e293b)', label: 'לילה', dark: true },
  sun:  { bg: 'linear-gradient(180deg,#fdf2f8,#fce7f3 40%,#fdf2f8)', label: 'שקיעה', dark: false },
}

// ============================================================
// Menu Mock Responses (fallback when API unavailable)
// TODO: TD-004 — regenerate from live API periodically
// ============================================================
const MOCK_RESPONSES = {
  '📖 חידוד מושגים והגדרות': 'מצוין! 📖\n\n**באיזה נושא תרצה להתמקד?**\n\n🔹 **הכרזת העצמאות** – עקרונות ומשמעויות\n🔹 **זכויות אדם ואזרח** – חירויות יסוד\n🔹 **מערכת השלטון** – כנסת, ממשלה, משפט\n🔹 **דמוקרטיה** – עקרונות וסוגים\n\n✏️ **כתוב מושג** ונתחיל.',
  '✍️ פיצוח שאלות אירוע': 'מעולה! ✍️\n\n📰 **שאלת אירוע** – העלה תמונה ואנתח לפי **ז.ק.ה**\n🧠 **שאלות ידע** – הגדרות ומושגים\n\n📎 לחץ על 📎 להעלאה.',
  '⚖️ כתיבת שאלת עמדה': 'יופי! ⚖️\n\n**מבנה תשובה:**\n1️⃣ **טענה** – הצגת עמדה\n2️⃣ **נימוק ראשון** – מושג אזרחי\n3️⃣ **נימוק שני** – מושג / טענת נגד\n\n✏️ **כתוב נושא.**',
  '🔮 סימולציית בגרות': 'סימולציה! 🔮\n\n**שאלה 1 – ידע (10 נק׳):**\n\n**הסבירו מהו "שלטון החוק" והביאו דוגמה ליישומו בישראל.**\n\n💡 **כתוב תשובתך**',
  '📂 בדיקת חומר לימוד': '📂 **בדיקת חומר**\n\nאין קבצים כרגע.\n📎 **העלה PDF/תמונה** ואסרוק.',
}

// ============================================================
// Markdown Formatter
// Converts basic markdown to HTML for message rendering
// TODO: TD-006 — replace with react-markdown in Sprint 2
// ============================================================
function fmt(text) {
  if (!text) return ''
  return text
    .replace(/^### (.+)$/gm, '<h3 style="font-size:15px;font-weight:700;margin:8px 0 4px;direction:rtl">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 style="font-size:17px;font-weight:700;margin:10px 0 4px;direction:rtl">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 style="font-size:19px;font-weight:700;margin:12px 0 6px;direction:rtl">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^---$/gm, '<hr style="border:none;border-top:1px solid #e2e8f0;margin:12px 0"/>')
    .replace(/\n/g, '<br/>')
}

// ============================================================
// Main Chat Component
// ============================================================
export default function ChatBox() {
  // State
  const [msgs, setMsgs] = useState([])
  const [inp, setInp] = useState('')
  const [typing, setTyping] = useState(false)
  const [avatar, setAvatar] = useState('farmer')
  const [theme, setTheme] = useState('def')
  const [showSettings, setShowSettings] = useState(false)
  const [showMenu, setShowMenu] = useState(true)

  // Refs
  const endRef = useRef(null)
  const initRef = useRef(true)
  const inputRef = useRef(null)

  // Current avatar and theme
  const av = AVATARS[avatar]
  const th = THEMES[theme]

  // Welcome message on mount
  useEffect(() => {
    setMsgs([{
      role: 'assistant',
      content: '👋 אהלן, כאן עזרא. מוכנים לאזרחות? 🇮🇱',
    }])
  }, [])

  // Auto-scroll (skip on initial render)
  useEffect(() => {
    if (initRef.current) {
      initRef.current = false
      return
    }
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, typing])

  // Send message to API
  async function sendMessage(text) {
    if (!text.trim()) return

    const userMsg = { role: 'user', content: text.trim() }
    const newMsgs = [...msgs, userMsg]
    setMsgs(newMsgs)
    setInp('')
    setShowMenu(false)
    setTyping(true)

    // Focus back to input
    setTimeout(() => inputRef.current?.focus(), 100)

    try {
      // Check for mock response (menu buttons)
      if (MOCK_RESPONSES[text.trim()]) {
        // Simulate delay
        await new Promise(r => setTimeout(r, 800 + Math.random() * 600))
        setMsgs([...newMsgs, {
          role: 'assistant',
          content: MOCK_RESPONSES[text.trim()],
        }])
        setTyping(false)
        return
      }

      // Call API
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMsgs.map(m => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      const data = await res.json()

      if (data.error) {
        setMsgs([...newMsgs, {
          role: 'assistant',
          content: `⚠️ ${data.error}`,
        }])
      } else {
        setMsgs([...newMsgs, {
          role: 'assistant',
          content: data.content,
        }])
      }
    } catch (err) {
      console.error('Send error:', err)
      setMsgs([...newMsgs, {
        role: 'assistant',
        content: '⚠️ שגיאת תקשורת. בדוק את החיבור ונסה שוב.',
      }])
    }

    setTyping(false)
  }

  // Handle menu button click
  function handleMenuClick(label) {
    sendMessage(label)
  }

  // Handle form submit
  function handleSubmit(e) {
    e.preventDefault()
    sendMessage(inp)
  }

  // ============================================================
  // Render
  // ============================================================
  return (
    <div
      dir="rtl"
      style={{
        height: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: th.bg,
        color: th.dark ? '#e2e8f0' : '#1e293b',
        fontFamily: "'Rubik', sans-serif",
        direction: 'rtl',
      }}
    >
      {/* Header */}
      <header
        dir="rtl"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          borderBottom: `1px solid ${th.dark ? '#334155' : '#e2e8f0'}`,
          background: th.dark ? '#0f172a' : 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(8px)',
          flexShrink: 0,
          direction: 'rtl',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, direction: 'rtl' }}>
          <img
            src={av.src}
            alt={av.label}
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid #3b82f6',
            }}
          />
          <div dir="rtl">
            <div style={{ fontWeight: 600, fontSize: 15, direction: 'rtl' }}>עזרא 🇮🇱</div>
            <div style={{ fontSize: 11, opacity: 0.6, direction: 'rtl' }}>
              {typing ? 'מקליד...' : 'מורה AI לבגרות באזרחות'}
            </div>
          </div>
        </div>
        <button
          onClick={() => setShowSettings(!showSettings)}
          style={{
            background: 'none',
            border: 'none',
            fontSize: 22,
            cursor: 'pointer',
            padding: 6,
          }}
          aria-label="הגדרות"
        >
          ⚙️
        </button>
      </header>

      {/* Messages Area */}
      <main
        dir="rtl"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px 12px 8px',
          direction: 'rtl',
        }}
      >
        {msgs.map((m, i) => (
          <div
            key={i}
            className="msg-enter"
            dir="rtl"
            style={{
              display: 'flex',
              justifyContent: m.role === 'user' ? 'flex-start' : 'flex-end',
              marginBottom: 10,
              direction: 'rtl',
            }}
          >
            {m.role === 'assistant' && (
              <img
                src={av.src}
                alt=""
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  marginLeft: 8,
                  flexShrink: 0,
                  alignSelf: 'flex-end',
                }}
              />
            )}
            <div
              dir="rtl"
              style={{
                maxWidth: '80%',
                padding: '10px 14px',
                borderRadius: m.role === 'user'
                  ? '16px 16px 4px 16px'
                  : '16px 16px 16px 4px',
                background: m.role === 'user'
                  ? 'linear-gradient(135deg, #3b82f6, #2563eb)'
                  : th.dark ? '#1e293b' : '#ffffff',
                color: m.role === 'user' ? '#fff' : th.dark ? '#e2e8f0' : '#1e293b',
                fontSize: 14,
                lineHeight: 1.6,
                boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                direction: 'rtl',
                textAlign: 'right',
              }}
              dangerouslySetInnerHTML={{ __html: fmt(m.content) }}
            />
          </div>
        ))}

        {/* Menu Quick-Reply Buttons */}
        {showMenu && msgs.length > 0 && (
          <div dir="rtl" style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '8px 4px 16px', direction: 'rtl' }}>
            {Object.keys(MOCK_RESPONSES).map((label) => (
              <button
                key={label}
                onClick={() => handleMenuClick(label)}
                dir="rtl"
                style={{
                  padding: '10px 16px',
                  borderRadius: 12,
                  border: `1px solid ${th.dark ? '#475569' : '#cbd5e1'}`,
                  background: th.dark ? '#1e293b' : '#ffffff',
                  color: th.dark ? '#e2e8f0' : '#1e293b',
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                  textAlign: 'right',
                  fontFamily: "'Rubik', sans-serif",
                  direction: 'rtl',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => {
                  e.target.style.background = th.dark ? '#334155' : '#f1f5f9'
                  e.target.style.borderColor = '#3b82f6'
                }}
                onMouseLeave={e => {
                  e.target.style.background = th.dark ? '#1e293b' : '#ffffff'
                  e.target.style.borderColor = th.dark ? '#475569' : '#cbd5e1'
                }}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Typing Indicator */}
        {typing && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginBottom: 10,
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: 4,
                padding: '12px 16px',
                borderRadius: 16,
                background: th.dark ? '#1e293b' : '#ffffff',
              }}
            >
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="typing-dot"
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: '#3b82f6',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={endRef} />
      </main>

      {/* Settings Panel */}
      {showSettings && (
        <div
          dir="rtl"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: th.dark ? '#1e293b' : '#ffffff',
            borderTop: `1px solid ${th.dark ? '#334155' : '#e2e8f0'}`,
            borderRadius: '16px 16px 0 0',
            padding: 16,
            zIndex: 50,
            maxHeight: '60vh',
            overflowY: 'auto',
            direction: 'rtl',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, direction: 'rtl' }}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, direction: 'rtl' }}>⚙️ הגדרות</h3>
            <button onClick={() => setShowSettings(false)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer' }}>✕</button>
          </div>

          {/* Avatar Selection */}
          <div style={{ marginBottom: 16 }}>
            <div dir="rtl" style={{ fontSize: 13, fontWeight: 600, marginBottom: 8, direction: 'rtl' }}>🎭 פרסונה</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {Object.entries(AVATARS).map(([key, val]) => (
                <button
                  key={key}
                  onClick={() => setAvatar(key)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                    padding: 6,
                    borderRadius: 10,
                    border: avatar === key ? '2px solid #3b82f6' : '2px solid transparent',
                    background: avatar === key ? (th.dark ? '#1e3a5f' : '#eff6ff') : 'transparent',
                    cursor: 'pointer',
                    width: 64,
                  }}
                >
                  <img
                    src={val.src}
                    alt={val.label}
                    style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <span style={{ fontSize: 10, textAlign: 'center', direction: 'rtl' }}>{val.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Theme Selection */}
          <div>
            <div dir="rtl" style={{ fontSize: 13, fontWeight: 600, marginBottom: 8, direction: 'rtl' }}>🎨 ערכת נושא</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {Object.entries(THEMES).map(([key, val]) => (
                <button
                  key={key}
                  onClick={() => setTheme(key)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 8,
                    border: theme === key ? '2px solid #3b82f6' : `1px solid ${th.dark ? '#475569' : '#cbd5e1'}`,
                    background: theme === key ? (th.dark ? '#1e3a5f' : '#eff6ff') : 'transparent',
                    fontSize: 12,
                    cursor: 'pointer',
                    fontFamily: "'Rubik', sans-serif",
                    color: th.dark ? '#e2e8f0' : '#1e293b',
                    direction: 'rtl',
                  }}
                >
                  {val.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input Area */}
      <form
        onSubmit={handleSubmit}
        dir="rtl"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '10px 12px',
          borderTop: `1px solid ${th.dark ? '#334155' : '#e2e8f0'}`,
          background: th.dark ? '#0f172a' : 'rgba(255,255,255,0.9)',
          flexShrink: 0,
          direction: 'rtl',
        }}
      >
        {/* File Upload Button */}
        <button
          type="button"
          style={{
            background: 'none',
            border: 'none',
            fontSize: 22,
            cursor: 'pointer',
            padding: 4,
            opacity: 0.6,
          }}
          title="העלאת קובץ"
        >
          📎
        </button>

        {/* Text Input */}
        <input
          ref={inputRef}
          type="text"
          value={inp}
          onChange={e => setInp(e.target.value)}
          placeholder="שאל את עזרא..."
          dir="rtl"
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: 20,
            border: `1px solid ${th.dark ? '#475569' : '#d1d5db'}`,
            background: th.dark ? '#1e293b' : '#f9fafb',
            color: th.dark ? '#e2e8f0' : '#1e293b',
            fontSize: 14,
            fontFamily: "'Rubik', sans-serif",
            outline: 'none',
            direction: 'rtl',
            textAlign: 'right',
          }}
          disabled={typing}
        />

        {/* Send Button */}
        <button
          type="submit"
          disabled={!inp.trim() || typing}
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: 'none',
            background: inp.trim() && !typing ? '#3b82f6' : '#94a3b8',
            color: '#fff',
            fontSize: 18,
            cursor: inp.trim() && !typing ? 'pointer' : 'default',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'background 0.2s',
          }}
        >
          ↑
        </button>
      </form>
    </div>
  )
}
