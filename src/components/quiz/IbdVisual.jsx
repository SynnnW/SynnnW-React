// src/components/quiz/IbdVisual.jsx
// Komponen visual lengkap per-soal IBD:
//   - Mendukung Model 3D Interaktif (Mode "3d" dengan preload di awal), Skema Vektor 2D (highlight #facc15),
//     serta Gambar Asli Modul/PPT dosen (/assets/ibd/*.png).
//   - Menjaga kerahasiaan jawaban: label spesifik hanya ditampilkan setelah pengguna menjawab (isRevealed).
import { useState } from 'react';
import AnatomyViewer3D from '../../pages/anatomy-lab/AnatomyViewer3D';
import { IBD_VISUAL_MODES } from '../../lib/ibdVisualAccess';
import { CATALOG_BY_KEY } from '../../lib/anatomy3d/catalog';
import IbdDiagram2D from './IbdDiagrams2D';
import '../../styles/quizUas.css';

export default function IbdVisual({
  question,
  mode = IBD_VISUAL_MODES.FAST,
  isRevealed = false,
}) {
  const v = question?.visual;
  const imgSrc = question?.image || v?.image || null;
  const validMeshes = Array.isArray(v?.meshes)
    ? v.meshes.filter((k) => Boolean(CATALOG_BY_KEY[k]?.assetPath))
    : [];
  const has3D = mode === IBD_VISUAL_MODES.THREE_D && validMeshes.length > 0;
  const has2D = Boolean(v?.diagram);

  const defaultTab = has3D ? '3d' : (has2D ? '2d' : (imgSrc ? 'img' : null));
  const [activeTab, setActiveTab] = useState(null);

  if (!defaultTab) return null;

  const currentTab =
    (activeTab === '3d' && has3D) ||
    (activeTab === '2d' && has2D) ||
    (activeTab === 'img' && imgSrc)
      ? activeTab
      : defaultTab;

  const selectedMesh =
    v?.selectedMesh && CATALOG_BY_KEY[v.selectedMesh]?.assetPath
      ? v.selectedMesh
      : validMeshes[0];

  const statusText = isRevealed
    ? (v?.label || question?.imageCaption || 'Ilustrasi materi IBD')
    : (has3D || has2D
        ? 'Bagian bertanda kuning (#facc15) adalah fokus struktur/mekanisme soal'
        : 'Perhatikan gambar rujukan dari modul dosen berikut');

  return (
    <figure className="anfis-vis-card" aria-label="Ilustrasi visual soal Ilmu Biomedik Dasar">
      <div className="anfis-vis-head">
        <div className="anfis-vis-legend">
          <span className="anfis-vis-dot" aria-hidden="true" />
          <span className="anfis-vis-status">{statusText}</span>
        </div>

        <div className="ibd-vis-tabs" role="group" aria-label="Pilih jenis tampilan visual">
          {has3D && (
            <button
              type="button"
              className={`anfis-vis-switch${currentTab === '3d' ? ' is-active' : ''}`}
              aria-pressed={currentTab === '3d'}
              onClick={() => setActiveTab('3d')}
            >
              <i className="fa-solid fa-cube" aria-hidden="true" /> Model 3D
            </button>
          )}
          {has2D && (
            <button
              type="button"
              className={`anfis-vis-switch${currentTab === '2d' ? ' is-active' : ''}`}
              aria-pressed={currentTab === '2d'}
              onClick={() => setActiveTab('2d')}
            >
              <i className="fa-solid fa-vector-square" aria-hidden="true" /> Skema 2D
            </button>
          )}
          {imgSrc && (
            <button
              type="button"
              className={`anfis-vis-switch${currentTab === 'img' ? ' is-active' : ''}`}
              aria-pressed={currentTab === 'img'}
              onClick={() => setActiveTab('img')}
            >
              <i className="fa-solid fa-image" aria-hidden="true" /> Gambar Modul
            </button>
          )}
        </div>
      </div>

      {currentTab === '3d' && has3D && (
        <div className="anfis-vis-3d-frame">
          <AnatomyViewer3D
            key={`${question.id}_${selectedMesh}`}
            viewMode="organ"
            organKeys={validMeshes}
            selectedKey={selectedMesh}
            highlightSingle={true}
            highlightColor="#facc15"
            compact={true}
            hideLayerBar={true}
            autoRotate={false}
            autoContext={true}
            hideScientificLegend={!isRevealed}
          />
        </div>
      )}

      {currentTab === '2d' && has2D && (
        <div className="anfis-vis-2d-frame">
          <IbdDiagram2D
            diagram={v.diagram}
            part={v.part}
            showLegend={isRevealed}
            interactive={isRevealed}
          />
        </div>
      )}

      {currentTab === 'img' && imgSrc && (
        <div className="anfis-vis-2d-frame ibd-img-frame">
          <img
            src={imgSrc}
            alt={isRevealed ? (question?.imageCaption || v?.label || 'Gambar modul IBD') : 'Ilustrasi anatomi dan fisiologi IBD'}
            loading="lazy"
            className="ibd-vis-img"
          />
          {isRevealed && question?.imageCaption && (
            <figcaption className="ibd-vis-caption">{question.imageCaption}</figcaption>
          )}
        </div>
      )}
    </figure>
  );
}
