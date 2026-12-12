// src/lib/picoMarkdown.js
// Parser Markdown aman (tanpa HTML mentah / dangerouslySetInnerHTML) untuk jawaban Pico AI.
// Mendukung: paragraf, heading, unordered/ordered list, tabel GFM (| a | b |),
// fenced code block (```lang ... ```), serta inline **bold**, *italic*, dan `code`.

function splitTableRow(line) {
  const trimmed = line.trim();
  const stripped = trimmed.replace(/^\|/, '').replace(/\|$/, '');
  const cells = [];
  let cur = '';
  let escaped = false;
  for (let i = 0; i < stripped.length; i += 1) {
    const ch = stripped[i];
    if (escaped) {
      cur += ch;
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (ch === '|') {
      cells.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  cells.push(cur.trim());
  return cells;
}

function parseTableSeparator(line) {
  const trimmed = line.trim();
  if (!trimmed.includes('|') && !trimmed.includes('-')) return null;
  const cells = splitTableRow(trimmed);
  if (cells.length < 1) return null;
  const aligns = [];
  for (const c of cells) {
    if (!/^:?-{3,}:?$/.test(c)) return null;
    if (c.startsWith(':') && c.endsWith(':')) aligns.push('center');
    else if (c.endsWith(':')) aligns.push('right');
    else aligns.push('left');
  }
  return aligns;
}

function looksLikeTableHeader(line) {
  const t = line.trim();
  if (!t || !t.includes('|')) return false;
  // Minimal harus punya 2 kolom yang bermakna
  const cells = splitTableRow(t);
  return cells.length >= 2;
}

/**
 * Ubah teks Markdown menjadi daftar blok terstruktur.
 * Blok:
 *  - { type: 'code', lang: string, content: string }
 *  - { type: 'table', headers: string[], aligns: string[], rows: string[][] }
 *  - { type: 'heading', level: 1|2|3, text: string }
 *  - { type: 'ul' | 'ol', items: string[] }
 *  - { type: 'p', text: string }
 */
export function parsePicoMarkdown(rawText) {
  const lines = String(rawText || '').replace(/\r\n?/g, '\n').split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // 1. Fenced code block (```lang ... ```)
    const fenceMatch = trimmed.match(/^```([a-zA-Z0-9_+#.-]*)\s*$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || '';
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length && lines[i].trim().startsWith('```')) {
        i += 1;
      }
      blocks.push({ type: 'code', lang, content: codeLines.join('\n') });
      continue;
    }

    // 2. GFM Table (header row + separator row + 0..n body rows)
    if (i + 1 < lines.length && looksLikeTableHeader(line)) {
      const aligns = parseTableSeparator(lines[i + 1]);
      if (aligns) {
        const headers = splitTableRow(line);
        const colCount = Math.max(headers.length, aligns.length);
        const normHeaders = Array.from({ length: colCount }, (_, idx) => headers[idx] || '');
        const normAligns = Array.from({ length: colCount }, (_, idx) => aligns[idx] || 'left');
        i += 2;
        const rows = [];
        while (i < lines.length) {
          const rLine = lines[i].trim();
          if (!rLine || !rLine.includes('|') || rLine.startsWith('```')) break;
          const cells = splitTableRow(lines[i]);
          rows.push(Array.from({ length: colCount }, (_, idx) => cells[idx] || ''));
          i += 1;
        }
        blocks.push({ type: 'table', headers: normHeaders, aligns: normAligns, rows });
        continue;
      }
    }

    // 3. Heading (# / ## / ###)
    const headingMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i += 1;
      continue;
    }

    // 4. Unordered list (- / * / •)
    if (/^[-*•]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // 5. Ordered list (1. / 1))
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // 6. Paragraph — gabungkan baris berurutan yang bukan blok khusus
    const paraLines = [];
    while (i < lines.length) {
      const cur = lines[i];
      const curTrim = cur.trim();
      if (!curTrim) break;
      if (/^```/.test(curTrim)) break;
      if (/^(#{1,3})\s+/.test(curTrim)) break;
      if (/^[-*•]\s+/.test(curTrim)) break;
      if (/^\d+[.)]\s+/.test(curTrim)) break;
      if (i + 1 < lines.length && looksLikeTableHeader(cur) && parseTableSeparator(lines[i + 1])) {
        break;
      }
      paraLines.push(curTrim);
      i += 1;
    }
    if (paraLines.length) {
      blocks.push({ type: 'p', text: paraLines.join(' ') });
    } else {
      // Fallback pengaman agar loop tidak pernah macet
      blocks.push({ type: 'p', text: trimmed });
      i += 1;
    }
  }

  return blocks;
}

/**
 * Ubah segmen teks menjadi token inline aman (`text`, `strong`, `em`, `code`).
 */
export function parseInlineTokens(text) {
  const input = String(text || '');
  const tokens = [];
  const re = /(\*\*[^*\n]+?\*\*|`[^`\n]+?`|\*[^*\n]+?\*)/g;
  let last = 0;
  let match;

  while ((match = re.exec(input)) !== null) {
    if (match.index > last) {
      tokens.push({ type: 'text', value: input.slice(last, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ type: 'strong', value: raw.slice(2, -2) });
    } else if (raw.startsWith('`') && raw.endsWith('`')) {
      tokens.push({ type: 'code', value: raw.slice(1, -1) });
    } else if (raw.startsWith('*') && raw.endsWith('*')) {
      tokens.push({ type: 'em', value: raw.slice(1, -1) });
    } else {
      tokens.push({ type: 'text', value: raw });
    }
    last = match.index + raw.length;
  }

  if (last < input.length) {
    tokens.push({ type: 'text', value: input.slice(last) });
  }
  return tokens;
}
