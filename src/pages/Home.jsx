import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getUnifiedUserIdentity } from '@/lib/quizProfile';
import { readLastVisitedPage } from '@/lib/lastVisitedPage';
import { RollingNumber, StaggerCard, StaggerGroup } from '@/components/MotionPrimitives';
import { EASE_OUT } from '@/lib/motion';
import '@/styles/quizGlass.css';
import '@/styles/quizShell.css';
import '@/styles/quizHome.css';

const HUB_CSS = `
  .swh-page {
    min-height: calc(100dvh - var(--nav-h, 64px));
    background: var(--nm-bg, var(--bg));
    padding: clamp(16px, 2.8vw, 34px) clamp(14px, 3vw, 28px) clamp(40px, 5vw, 64px);
  }
  .swh-inner {
    max-width: 1120px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: clamp(16px, 2.2vw, 24px);
  }
  .swh-hero-split {
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(240px, 0.85fr);
    gap: clamp(14px, 2.4vw, 26px);
    align-items: end;
  }
  @media (max-width: 860px) {
    .swh-hero-split {
      grid-template-columns: 1fr;
      align-items: stretch;
    }
  }
  .swh-hero-title {
    margin: 0;
    font-family: var(--font-display);
    font-size: clamp(2rem, 4.4vw, 3.35rem);
    font-weight: 500;
    line-height: 1.06;
    letter-spacing: -0.025em;
    color: var(--text);
    text-wrap: balance;
  }
  .swh-hero-aside {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 18px 20px;
    border-radius: var(--r-m);
    background: var(--nm-bg);
    border: 1px solid var(--nm-edge);
    box-shadow: var(--nm-inset-sm);
  }
  .swh-aside-label {
    font-family: var(--font-mono);
    font-size: .7rem;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--text-faint);
  }
  .swh-aside-stat {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding-top: 8px;
    border-top: 1px solid var(--nm-edge);
    font-size: .84rem;
    color: var(--text-dim);
  }
  .swh-aside-stat span {
    white-space: nowrap;
  }
  .swh-aside-stat strong {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    color: var(--text);
    font-weight: 600;
    text-align: right;
  }
  /* Bento asimetris: pintu utama Quiziz lebih dominan daripada 2 pintu sekunder */
  .swh-doors {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr) minmax(0, 0.92fr);
    gap: clamp(14px, 2vw, 22px);
  }
  @media (max-width: 960px) {
    .swh-doors {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .swh-door--featured {
      grid-column: span 2;
    }
  }
  @media (max-width: 640px) {
    .swh-doors {
      grid-template-columns: 1fr;
    }
    .swh-door--featured {
      grid-column: span 1;
    }
    .swh-door,
    .swh-door--featured {
      min-height: 0;
    }
  }
  .swh-door {
    min-height: 204px;
    transition: border-color var(--dur-fast) ease, box-shadow var(--dur-fast) ease;
  }
  .swh-door:hover {
    transform: none;
    border-color: color-mix(in srgb, var(--accent-text) 50%, var(--nm-edge));
  }
  .swh-door--featured {
    min-height: 216px;
    border-color: color-mix(in srgb, var(--accent-text) 34%, var(--nm-edge));
    box-shadow: var(--nm-raise);
  }
  .swh-door--zine {
    border-width: 1.5px;
    border-color: var(--border2);
  }
  .swh-door-soon {
    border-style: dashed;
    box-shadow: var(--nm-inset-sm);
  }
  .swh-door-meta {
    font-family: var(--font-mono);
    font-size: .72rem;
    font-weight: 600;
    color: var(--accent-text);
    letter-spacing: .04em;
  }
  .swh-door-soon .swh-door-meta {
    color: var(--text-faint);
  }
  .swh-account-row {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: .88rem;
    font-weight: 600;
    color: var(--text);
  }
  .swh-account-avatar {
    width: 30px;
    height: 30px;
    border-radius: 999px;
    object-fit: cover;
    display: inline-grid;
    place-items: center;
    background: var(--accent);
    color: var(--on-accent);
    font-size: .76rem;
    font-weight: 700;
    flex-shrink: 0;
  }
  .swh-portfolio-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    padding: 20px 22px;
    background: var(--nm-bg);
    border: 1px solid var(--nm-edge);
    border-radius: var(--r-notch);
    box-shadow: var(--nm-raise-sm);
  }
  .swh-portfolio-copy {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .swh-portfolio-copy strong {
    font-family: var(--font-display);
    font-size: 1.15rem;
    font-weight: 500;
    letter-spacing: -0.015em;
    color: var(--text);
  }
  .swh-portfolio-copy span {
    font-size: .84rem;
    color: var(--qzg-text-dim);
  }
`;

const DOORS = [
  {
    key: 'quiziz',
    to: '/quiziz',
    icon: 'fa-solid fa-graduation-cap',
    meta: 'Modul & Ujian',
    title: 'Quiziz',
    desc: 'Materi dan latihan soal (MALA), UTS, UAS, Anatomy Lab 3D, serta asisten belajar AI — tertata per jurusan dan semester.',
    cta: 'Masuk Quiziz',
    featured: true,
    zine: false,
    soon: false,
  },
  {
    key: 'menfess',
    to: '/26menfess',
    icon: 'fa-solid fa-paper-plane',
    meta: 'Komunitas FKEP 2026',
    title: '26Menfess',
    desc: 'Kirim menfess anonim, baca curhatan atau request lagu teman kampus, lalu pantau tayang di satu feed.',
    cta: 'Buka 26Menfess',
    featured: false,
    zine: true,
    soon: false,
  },
  {
    key: 'jasa',
    to: '/jasa-editing',
    icon: 'fa-solid fa-clapperboard',
    meta: 'Segera Hadir',
    title: 'Jasa Editing',
    desc: 'Editing video, desain poster, dan pembuatan web custom SynnnW — sedang disiapkan untuk dibuka.',
    cta: 'Lihat Info',
    featured: false,
    zine: false,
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
        {/* ── Hero Asimetris 8/4: Editorial Serif + Panel Ringkas Neumorphic ── */}
        <section className="qz-beranda-hero" aria-label="Beranda SynnnW Studio">
          <div className="swh-hero-split">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span className="qz-beranda-kicker">
                SynnnW Studio
              </span>

              <h1 className="swh-hero-title">
                {firstName
                  ? (isID ? `Halo, ${firstName}. Mau lanjut ke mana hari ini?` : `Hi, ${firstName}. Where to next?`)
                  : (isID ? 'Satu akun SynnnW, tiga ruang utama.' : 'One SynnnW account, three main spaces.')}
              </h1>

              <div className="qz-beranda-copy">
                <p>
                  {isID
                    ? 'Pilih ruang yang ingin kamu buka: belajar terstruktur di Quiziz, berkirim pesan di 26Menfess, atau cek layanan Jasa Editing. Semua berbagi satu identitas akun.'
                    : 'Choose your space: structured study in Quiziz, anonymous notes in 26Menfess, or Editing Services. Everything shares one account.'}
                </p>
              </div>

              <div className="qz-beranda-actions">
                {!identity ? (
                  <Link to="/login" className="qz-btn qz-btn-primary">
                    <i className="fa-solid fa-right-to-bracket" aria-hidden="true" />
                    {isID ? 'Masuk Akun SynnnW' : 'Sign In'}
                  </Link>
                ) : (
                  <Link to="/quiziz" className="qz-btn qz-btn-primary">
                    <i className="fa-solid fa-graduation-cap" aria-hidden="true" />
                    {isID ? 'Lanjut Belajar di Quiziz' : 'Continue in Quiziz'}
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
            </div>

            <aside className="swh-hero-aside" aria-label="Status ruang belajar">
              <span className="swh-aside-label">
                {identity ? (isID ? 'Sesi Aktif' : 'Active Session') : (isID ? 'Ringkasan Ruang' : 'Space Overview')}
              </span>

              {identity ? (
                <div className="swh-account-row">
                  {identity.photoURL ? (
                    <img className="swh-account-avatar" src={identity.photoURL} alt="" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="swh-account-avatar" aria-hidden="true">
                      {(fullName || 'S').slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <span>{fullName}</span>
                </div>
              ) : (
                <p style={{ margin: 0, fontSize: '.84rem', lineHeight: 1.55, color: 'var(--text-dim)' }}>
                  {isID
                    ? 'Materi kuliah & Anatomy Lab bebas dibaca kapan saja; masuk Google saat mulai latihan soal.'
                    : 'Study modules & Anatomy Lab are open to read anytime; sign in with Google when starting quizzes.'}
                </p>
              )}

              <div className="swh-aside-stat">
                <span>{isID ? 'Jurusan aktif' : 'Active tracks'}</span>
                <strong><RollingNumber value={2} suffix=" Prodi" /></strong>
              </div>
              <div className="swh-aside-stat">
                <span>{isID ? 'Ruang terhubung' : 'Connected spaces'}</span>
                <strong><RollingNumber value={3} suffix={isID ? ' Ruang Terpadu' : ' Unified Spaces'} /></strong>
              </div>
            </aside>
          </div>
        </section>

        {/* ── 3 Pintu Utama (Bento Asimetris + Stagger Editorial) ── */}
        <section aria-label="Pilihan fitur utama">
          <StaggerGroup className="swh-doors" stagger={0.05} delay={0.03}>
            {DOORS.map(door => (
              <StaggerCard key={door.key} y={10} style={{ display: 'flex' }}>
                <Link
                  to={door.to}
                  style={{ width: '100%' }}
                  className={`qz-nav-card swh-door${door.featured ? ' swh-door--featured' : ''}${door.zine ? ' swh-door--zine' : ''}${door.soon ? ' swh-door-soon' : ''}`}
                >
                  <div>
                    <div className="qz-nav-card-top">
                      <span className="qz-nav-card-ico" aria-hidden="true">
                        <i className={door.icon} />
                      </span>
                      <span className="swh-door-meta">{door.meta}</span>
                    </div>
                    <h2 className="qz-nav-card-title">{door.title}</h2>
                    <p className="qz-nav-card-desc">{door.desc}</p>
                  </div>

                  <span className="qz-nav-card-cta">
                    <span>{door.cta}</span>
                  </span>
                </Link>
              </StaggerCard>
            ))}
          </StaggerGroup>
        </section>

        {/* ── Akses Portofolio Editorial ── */}
        <motion.section
          className="swh-portfolio-bar"
          aria-label="Portofolio SynnnW Studio"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.1, ease: EASE_OUT }}
        >
          <div className="swh-portfolio-copy">
            <strong>{isID ? 'Karya film, desain, jurnal & profil Aldo' : 'Films, design works, journal & Aldo’s profile'}</strong>
            <span>{isID ? 'Seluruh arsip portofolio kreatif dan CV tampil terpisah dalam ruang editorialnya sendiri.' : 'All creative portfolio archives and CV live in their own editorial showcase.'}</span>
          </div>
          <Link to="/portfolio" className="qz-btn qz-btn-glass qz-btn-sm">
            <span>{isID ? 'Buka Portofolio' : 'Open Portfolio'}</span>
            <i className="fa-solid fa-up-right-from-square" aria-hidden="true" />
          </Link>
        </motion.section>
      </div>
    </div>
  );
}
