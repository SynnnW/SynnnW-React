// src/components/quiz/QuizShortSurveyPrompt.jsx
// Modal pilihan interaktif untuk user yang SUDAH login di Quiziz agar tidak dipaksa redirect:
// bisa memilih "Isi Kuis Singkat Sekarang" atau "Langsung Kerjakan Soal / Lanjut Belajar".
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Mascot from '@/components/mascot/Mascot';
import { getUnifiedUserIdentity } from '@/lib/quizProfile';

const PROMPT_CSS = `
  .qzp-backdrop {
    position: fixed;
    inset: 0;
    z-index: 950;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    background: color-mix(in srgb, #000 58%, transparent);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  }
  .qzp-dialog {
    width: 100%;
    max-width: 560px;
    padding: clamp(20px, 3vw, 28px);
    background: var(--nm-bg, var(--bg));
    border: 1px solid var(--nm-edge, var(--border));
    border-radius: var(--r-m, 16px);
    box-shadow: var(--nm-raise, 0 24px 60px rgba(0, 0, 0, .35));
    color: var(--text);
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .qzp-head {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .qzp-mascot {
    flex-shrink: 0;
    width: 60px;
    height: 60px;
    border-radius: var(--r-s, 12px);
    background: var(--nm-bg, var(--bg2));
    border: 1px solid var(--nm-edge, var(--border));
    box-shadow: var(--nm-inset-sm);
    display: grid;
    place-items: center;
    overflow: hidden;
  }
  .qzp-kicker {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: .68rem;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--accent-text);
    margin-bottom: 4px;
  }
  .qzp-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(1.18rem, 2.6vw, 1.45rem);
    font-weight: 600;
    line-height: 1.24;
    color: var(--text);
  }
  .qzp-desc {
    margin: 0;
    font-size: .88rem;
    line-height: 1.6;
    color: var(--qzg-text-dim, var(--text-dim));
  }
  .qzp-choices {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  @media (max-width: 560px) {
    .qzp-choices {
      grid-template-columns: 1fr;
    }
  }
  .qzp-choice {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 12px;
    padding: 16px;
    text-align: left;
    cursor: pointer;
    border-radius: var(--r-m, 14px);
    background: var(--nm-bg, var(--bg2));
    border: 1px solid var(--nm-edge, var(--border));
    box-shadow: var(--nm-raise-sm);
    color: var(--text);
    font-family: inherit;
    transition: transform .16s ease, border-color .16s ease, box-shadow .16s ease;
  }
  .qzp-choice:hover {
    transform: translateY(-2px);
    border-color: color-mix(in srgb, var(--accent-text) 55%, var(--nm-edge, var(--border)));
  }
  .qzp-choice:active {
    transform: translateY(1px);
    box-shadow: var(--nm-inset-sm);
  }
  .qzp-choice--primary {
    border-color: color-mix(in srgb, var(--accent) 55%, var(--nm-edge, var(--border)));
    background: color-mix(in srgb, var(--accent) 8%, var(--nm-bg, var(--bg2)));
  }
  .qzp-choice-ico {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    font-size: .95rem;
    background: var(--nm-bg, var(--bg));
    border: 1px solid var(--nm-edge, var(--border));
    box-shadow: var(--nm-inset-sm);
    color: var(--accent-text);
  }
  .qzp-choice--primary .qzp-choice-ico {
    background: var(--accent);
    color: var(--on-accent);
    border-color: transparent;
    box-shadow: none;
  }
  .qzp-choice strong {
    display: block;
    font-size: .94rem;
    margin-top: 8px;
    margin-bottom: 4px;
    color: var(--text);
  }
  .qzp-choice p {
    margin: 0;
    font-size: .78rem;
    line-height: 1.5;
    color: var(--qzg-text-dim, var(--text-dim));
  }
  .qzp-choice-cta {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: .72rem;
    font-weight: 700;
    letter-spacing: .04em;
    color: var(--accent-text);
  }
  .qzp-foot {
    font-size: .75rem;
    color: var(--qzg-text-faint, var(--text-faint));
    text-align: center;
    margin: 0;
  }
`;

export default function QuizShortSurveyPrompt({
  user,
  isQuestionRoute = false,
  onStartSurvey,
  onContinueDirect,
}) {
  const identity = getUnifiedUserIdentity(user);
  const firstName = (identity?.displayName || 'Sobat').split(' ')[0];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onContinueDirect?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onContinueDirect]);

  return (
    <div
      className="qzp-backdrop"
      data-area="quiziz"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qzp-title"
    >
      <style>{PROMPT_CSS}</style>
      <motion.div
        className="qzp-dialog"
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
      >
        <div className="qzp-head">
          <div className="qzp-mascot" aria-hidden="true">
            <Mascot mood="wave" size="xs" />
          </div>
          <div>
            <span className="qzp-kicker">
              <i className="fa-solid fa-sparkles" aria-hidden="true" />
              Kuis Singkat Profil · ~30 Detik
            </span>
            <h2 id="qzp-title" className="qzp-title">
              Halo {firstName}! Pilih mau mulai dari mana ya
            </h2>
          </div>
        </div>

        <p className="qzp-desc">
          Kamu udah login pakai akun Google nih. Mau isi kuis singkat sebentar buat lengkapi
          Nama, Kelas, Prodi, Kampus &amp; masukan, atau langsung lanjut aja sekarang?
        </p>

        <div className="qzp-choices">
          <button
            type="button"
            className="qzp-choice qzp-choice--primary"
            onClick={onStartSurvey}
          >
            <div>
              <span className="qzp-choice-ico" aria-hidden="true">
                <i className="fa-solid fa-clipboard-question" />
              </span>
              <strong>Isi Kuis Singkat Dulu</strong>
              <p>
                Cuma 8 langkah santai biar profil, jadwal kelas, dan rekomendasi belajarmu makin pas.
              </p>
            </div>
            <span className="qzp-choice-cta">
              Mulai Kuis Singkat <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            className="qzp-choice"
            onClick={onContinueDirect}
          >
            <div>
              <span className="qzp-choice-ico" aria-hidden="true">
                <i className={`fa-solid ${isQuestionRoute ? 'fa-bolt' : 'fa-book-open'}`} />
              </span>
              <strong>{isQuestionRoute ? 'Langsung Kerjakan Soal' : 'Langsung Lanjut Belajar'}</strong>
              <p>
                {isQuestionRoute
                  ? 'Lewati dulu buat sesi ini dan langsung masuk ke soal yang tadi kamu pencet.'
                  : 'Lewati dulu buat sesi ini dan langsung buka ruang belajar Quiziz.'}
              </p>
            </div>
            <span className="qzp-choice-cta">
              Lanjut Sekarang <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </span>
          </button>
        </div>

        <p className="qzp-foot">
          Pilihan ini fleksibel — profil juga bisa kamu ubah kapan aja lewat halaman Profil Quiziz.
        </p>
      </motion.div>
    </div>
  );
}
