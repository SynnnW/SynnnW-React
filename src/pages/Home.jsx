import { Link } from 'react-router-dom';
import { getUnifiedUserIdentity } from '@/lib/quizProfile';
import { readLastVisitedPage } from '@/lib/lastVisitedPage';
import '@/styles/quizGlass.css';
import '@/styles/quizShell.css';
import '@/styles/quizHome.css';

const HUB_CSS = `
  .swh-page {
    min-height: calc(100dvh - var(--nav-h, 64px));
    background: var(--nm-bg, var(--bg));
    padding: clamp(28px, 4.5vw, 56px) clamp(16px, 3vw, 28px) clamp(56px, 7vw, 88px);
  }
  .swh-inner {
    max-width: 1080px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: clamp(20px, 2.8vw, 32px);
  }
  .swh-doors {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(14px, 2vw, 22px);
  }
  @media (max-width: 880px) {
    .swh-doors {
      grid-template-columns: 1fr;
    }
  }
  .swh-door {
    min-height: 236px;
  }
  .swh-door-soon {
    border-style: dashed;
  }
  .swh-door-badge-soon {
    color: var(--qzg-text-dim) !important;
    background: var(--nm-bg) !important;
    border-color: var(--nm-edge) !important;
    box-shadow: var(--nm-inset-sm);
  }
  .swh-account-chip {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px 6px 7px;
    border-radius: 999px;
    background: var(--nm-bg);
    border: 1px solid var(--nm-edge);
    box-shadow: var(--nm-inset-sm);
    font-size: .8rem;
    font-weight: 600;
    color: var(--text);
  }
  .swh-account-avatar {
    width: 24px;
    height: 24px;
    border-radius: 999px;
    object-fit: cover;
    display: inline-grid;
    place-items: center;
    background: var(--accent);
    color: var(--on-accent);
    font-size: .72rem;
    font-weight: 700;
    flex-shrink: 0;
  }
  .swh-portfolio-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    flex-wrap: wrap;
    padding: 16px 20px;
    background: var(--nm-bg);
    border: 1px solid var(--nm-edge);
    border-radius: var(--r-m);
    box-shadow: var(--nm-raise-sm);
  }
  .swh-portfolio-copy {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .swh-portfolio-copy strong {
    font-size: .92rem;
    color: var(--text);
  }
  .swh-portfolio-copy span {
    font-size: .82rem;
    color: var(--qzg-text-dim);
  }
`;

const DOORS = [
  {
    key: 'quiziz',
    to: '/quiziz',
    icon: 'fa-solid fa-graduation-cap',
    badge: 'Belajar & AI',
    title: 'Quiziz',
    desc: 'Materi dan latihan soal (MALA), UTS, UAS, Anatomy Lab 3D, plus AI buat belajar bareng — rapi per semester.',
    cta: 'Masuk Quiziz',
    featured: true,
    soon: false,
  },
  {
    key: 'menfess',
    to: '/26menfess',
    icon: 'fa-solid fa-paper-plane',
    badge: 'Komunitas',
    title: '26Menfess',
    desc: 'Kirim menfess anonim, baca curhatan atau sapaan temen kampus, dan balas obrolan santai dalam satu feed.',
    cta: 'Buka 26Menfess',
    featured: false,
    soon: false,
  },
  {
    key: 'jasa',
    to: '/jasa-editing',
    icon: 'fa-solid fa-wand-magic-sparkles',
    badge: 'Segera Hadir',
    title: 'Jasa Editing',
    desc: 'Layanan editing video, desain poster, dan pembuatan web custom SynnnW — lagi disiapin buat buka akhir Desember.',
    cta: 'Lihat Info',
    featured: false,
    soon: true,
  },
];

export default function Home({ lang = 'id', user = null }) {
  const isID = lang !== 'en';
  const identity = user && !user.isAnonymous ? getUnifiedUserIdentity(user) : null;
  const fullName = identity?.displayName || identity?.name || '';
  const firstName = fullName ? fullName.split(' ')[0] : '';
  const lastPage = readLastVisitedPage();

  return (
    <div className="swh-page" data-area="quiziz">
      <style>{HUB_CSS}</style>
      <div className="swh-inner qz-home">
        {/* ── Hero Ringkas (tema sama persis dengan Beranda Quiziz) ── */}
        <section className="qz-beranda-hero" aria-label="Beranda SynnnW Studio">
          <span className="qz-beranda-kicker">
            <i className="fa-solid fa-star" aria-hidden="true" />
            SynnnW Studio · Portal Utama
          </span>

          <h1 className="qz-beranda-title">
            {firstName
              ? (isID ? `Halo, ${firstName}! Mau masuk ke mana hari ini?` : `Hi, ${firstName}! Where are you heading today?`)
              : (isID ? 'Satu akun SynnnW, tiga pintu utama.' : 'One SynnnW account, three main doors.')}
          </h1>

          <div className="qz-beranda-copy">
            <p>
              {isID
                ? 'Pilih area yang mau kamu buka: belajar bareng di Quiziz, nongkrong di 26Menfess, atau cek info Jasa Editing. Semua terhubung ke satu identitas akun yang sama.'
                : 'Pick the space you want to open: study in Quiziz, hang out in 26Menfess, or check Editing Services. Everything shares one SynnnW account.'}
            </p>
          </div>

          <div className="qz-beranda-actions">
            {identity ? (
              <span className="swh-account-chip">
                {identity.photoURL ? (
                  <img className="swh-account-avatar" src={identity.photoURL} alt="" referrerPolicy="no-referrer" />
                ) : (
                  <span className="swh-account-avatar" aria-hidden="true">
                    {(fullName || 'S').slice(0, 1).toUpperCase()}
                  </span>
                )}
                <span>{fullName}</span>
              </span>
            ) : (
              <Link to="/login" className="qz-btn qz-btn-primary">
                <i className="fa-solid fa-right-to-bracket" aria-hidden="true" />
                {isID ? 'Masuk Akun SynnnW' : 'Sign In'}
              </Link>
            )}

            <Link to="/app" className="qz-btn qz-btn-glass">
              <i className="fa-solid fa-table-cells-large" aria-hidden="true" />
              {isID ? 'Buka Dashboard' : 'Open Dashboard'}
            </Link>

            {lastPage?.path && lastPage.path !== '/' && (
              <Link to={lastPage.path} className="qz-btn qz-btn-ghost qz-btn-sm">
                <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" />
                {isID ? `Lanjutkan: ${lastPage.labelID}` : `Resume: ${lastPage.labelEN}`}
              </Link>
            )}
          </div>
        </section>

        {/* ── 3 Pintu Utama ── */}
        <section aria-label="Pilihan fitur utama">
          <div className="swh-doors">
            {DOORS.map(door => (
              <Link
                key={door.key}
                to={door.to}
                className={`qz-nav-card swh-door${door.featured ? ' qz-nav-card--featured' : ''}${door.soon ? ' swh-door-soon' : ''}`}
              >
                <div>
                  <div className="qz-nav-card-top">
                    <span className="qz-nav-card-ico" aria-hidden="true">
                      <i className={door.icon} />
                    </span>
                    <span className={`qz-nav-card-badge${door.soon ? ' swh-door-badge-soon' : ''}`}>
                      {door.badge}
                    </span>
                  </div>
                  <h2 className="qz-nav-card-title">{door.title}</h2>
                  <p className="qz-nav-card-desc">{door.desc}</p>
                </div>

                <span className="qz-nav-card-cta">
                  <span>{door.cta}</span>
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Akses Portofolio Terpisah ── */}
        <section className="swh-portfolio-bar" aria-label="Portofolio SynnnW Studio">
          <div className="swh-portfolio-copy">
            <strong>{isID ? 'Cari portofolio karya, film, desain & profil Aldo?' : 'Looking for works, films, design & Aldo’s profile?'}</strong>
            <span>{isID ? 'Semua karya, jurnal, tentang, dan CV sekarang punya rumahnya sendiri.' : 'All works, journal, about, and CV now live in their own portfolio section.'}</span>
          </div>
          <Link to="/portfolio" className="qz-btn qz-btn-glass qz-btn-sm">
            <span>{isID ? 'Buka Portofolio' : 'Open Portfolio'}</span>
            <i className="fa-solid fa-up-right-from-square" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
