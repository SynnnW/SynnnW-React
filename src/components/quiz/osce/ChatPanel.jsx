// src/components/quiz/osce/ChatPanel.jsx
import { useEffect, useRef, useState } from 'react';

export default function ChatPanel({ messages, onSend, sending, disabled, myLabel = 'Kamu', otherLabel = 'Lawan bicara', placeholder }) {
  const [text, setText] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length]);

  const submit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled || sending) return;
    setText('');
    onSend(trimmed);
  };

  return (
    <div className="osce-chat nm-inset">
      <ul className="osce-chat-list" ref={listRef} role="log" aria-live="polite">
        {messages.length === 0 && (
          <li className="osce-chat-empty">Belum ada percakapan — mulai ketik bagianmu sebagai perawat di bawah.</li>
        )}
        {messages.map((m, i) => (
          <li key={m.id || i} className={`osce-chat-bubble osce-chat-bubble--${m.mine ? 'me' : 'them'}`}>
            <span className="osce-chat-bubble-role">{m.mine ? myLabel : otherLabel}</span>
            <span className="osce-chat-bubble-text">{m.text}</span>
          </li>
        ))}
        {sending && (
          <li className="osce-chat-bubble osce-chat-bubble--them osce-chat-bubble--typing">
            <span className="osce-chat-bubble-role">{otherLabel}</span>
            <span className="osce-chat-bubble-text"><i className="fa-solid fa-ellipsis fa-fade" aria-hidden="true" /></span>
          </li>
        )}
      </ul>
      <form className="osce-chat-form" onSubmit={submit}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder || 'Ketik pesanmu sebagai perawat…'}
          maxLength={500}
          disabled={disabled}
          aria-label="Pesan"
        />
        <button type="submit" className="qz-btn qz-btn-primary qz-btn-sm" disabled={disabled || sending || !text.trim()}>
          <i className="fa-solid fa-paper-plane" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
