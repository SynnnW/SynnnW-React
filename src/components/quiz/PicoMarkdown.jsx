// src/components/quiz/PicoMarkdown.jsx
// Renderer Markdown aman (tanpa dangerouslySetInnerHTML) untuk panel Pico AI (Dock & QuizAI).
// Mendukung tabel GFM (scroll horizontal di layar kecil), fenced code block (+ tombol salin),
// heading, daftar berurut/tidak berurut, serta bold/italic/kode inline.
import { useState } from 'react';
import { parsePicoMarkdown, parseInlineTokens } from '@/lib/picoMarkdown';

function InlineText({ text }) {
  const tokens = parseInlineTokens(text);
  return tokens.map((tok, idx) => {
    if (tok.type === 'strong') return <strong key={idx}>{tok.value}</strong>;
    if (tok.type === 'em') return <em key={idx}>{tok.value}</em>;
    if (tok.type === 'code') return <code key={idx} className="pico-code">{tok.value}</code>;
    return <span key={idx}>{tok.value}</span>;
  });
}

function CodeBlock({ lang, content }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* abaikan bila izin clipboard ditolak */
    }
  }

  return (
    <div className="pico-codeblock">
      <div className="pico-codeblock-head">
        <span className="pico-codeblock-lang">{lang || 'kode'}</span>
        <button
          type="button"
          className="pico-codeblock-copy"
          onClick={handleCopy}
          aria-label="Salin blok kode"
        >
          <i className={`fa-solid ${copied ? 'fa-check' : 'fa-copy'}`} aria-hidden="true" />
          <span>{copied ? 'Tersalin' : 'Salin'}</span>
        </button>
      </div>
      <pre className="pico-codeblock-pre">
        <code>{content}</code>
      </pre>
    </div>
  );
}

export default function PicoMarkdown({ text }) {
  const blocks = parsePicoMarkdown(text);
  if (!blocks.length) return null;

  return (
    <div className="pico-md">
      {blocks.map((block, idx) => {
        if (block.type === 'code') {
          return <CodeBlock key={idx} lang={block.lang} content={block.content} />;
        }

        if (block.type === 'table') {
          return (
            <div key={idx} className="pico-table-wrap" role="region" aria-label="Tabel jawaban AI" tabIndex={0}>
              <table className="pico-table">
                <thead>
                  <tr>
                    {block.headers.map((head, cIdx) => (
                      <th key={cIdx} style={{ textAlign: block.aligns[cIdx] || 'left' }}>
                        <InlineText text={head} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} style={{ textAlign: block.aligns[cIdx] || 'left' }}>
                          <InlineText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.type === 'heading') {
          const cls = `pico-h pico-h--${block.level}`;
          if (block.level === 1) return <h4 key={idx} className={cls}><InlineText text={block.text} /></h4>;
          if (block.level === 2) return <h5 key={idx} className={cls}><InlineText text={block.text} /></h5>;
          return <h6 key={idx} className={cls}><InlineText text={block.text} /></h6>;
        }

        if (block.type === 'ul') {
          return (
            <ul key={idx} className="pico-ul">
              {block.items.map((item, j) => (
                <li key={j}><InlineText text={item} /></li>
              ))}
            </ul>
          );
        }

        if (block.type === 'ol') {
          return (
            <ol key={idx} className="pico-ol">
              {block.items.map((item, j) => (
                <li key={j}><InlineText text={item} /></li>
              ))}
            </ol>
          );
        }

        return (
          <p key={idx} className="pico-p">
            <InlineText text={block.text} />
          </p>
        );
      })}
    </div>
  );
}
