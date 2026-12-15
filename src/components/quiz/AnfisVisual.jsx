// src/components/quiz/AnfisVisual.jsx
// Komponen visual per-soal ANFIS 200:
//   - Mode "fast" (Tanpa 3D / Langsung Loss): render instan diagram SVG 2D dengan struktur yang ditanyakan disorot kuning (#facc15).
//   - Mode "3d" (Pakai 3D): render viewer 3D interaktif per-organ (dengan highlight kuning #facc15) bila soal punya model 3D,
//     plus tombol toggle opsional ke skema 2D atau fallback mulus ke 2D untuk soal mikro/histologi (telinga, tiroid, sperma, histologi usus).
import { useState } from 'react';
import AnatomyViewer3D from '../../pages/anatomy-lab/AnatomyViewer3D';
import { ANFIS_MODES } from '../../lib/anfisAccess';
import AnfisDiagram2D from './AnfisDiagrams2D';
import VisualZoomModal from './VisualZoomModal';
import '../../styles/quizUas.css';

export default function AnfisVisual({ question, mode = ANFIS_MODES.FAST, isRevealed = false }) {
  const v = question?.visual;
  const [prefer2D, setPrefer2D] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  if (!v) return null;

  const has3D = mode === ANFIS_MODES.THREE_D && Array.isArray(v.meshes) && v.meshes.length > 0;
  const show3D = has3D && !prefer2D;

  return (
    <figure className="anfis-vis-card" aria-label="Ilustrasi struktur anatomi soal">
      <div className="anfis-vis-head">
        <div className="anfis-vis-legend">
          <span className="anfis-vis-dot" aria-hidden="true" />
          <span className="anfis-vis-status">
            {isRevealed ? v.label : 'Bagian bertanda kuning adalah struktur yang ditanyakan'}
          </span>
        </div>
        <div className="anfis-vis-actions">
          {!show3D && (
            <button
              type="button"
              className="anfis-vis-zoom-btn"
              onClick={() => setZoomOpen(true)}
              aria-label="Perbesar diagram anatomi"
            >
              <i className="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true" /> Perbesar
            </button>
          )}
          {has3D && (
            <button
              type="button"
              className="anfis-vis-switch"
              onClick={() => setPrefer2D((p) => !p)}
            >
              <i className={`fa-solid ${show3D ? 'fa-vector-square' : 'fa-cube'}`} aria-hidden="true" />
              {show3D ? 'Lihat Skema 2D' : 'Lihat Model 3D'}
            </button>
          )}
        </div>
      </div>

      {show3D ? (
        <div className="anfis-vis-3d-frame">
          <AnatomyViewer3D
            key={`${question.id}_${v.selectedMesh || v.meshes[0]}`}
            viewMode="organ"
            organKeys={v.meshes}
            selectedKey={v.selectedMesh || v.meshes[0]}
            highlightSingle={true}
            highlightColor="#facc15"
            compact={true}
            hideLayerBar={true}
            autoRotate={false}
            autoContext={true}
            hideScientificLegend={!isRevealed}
          />
        </div>
      ) : (
        <>
          <div
            className="anfis-vis-2d-frame anfis-vis-2d-frame--zoomable"
            onClick={() => setZoomOpen(true)}
            title="Klik untuk memperbesar diagram"
          >
            <AnfisDiagram2D
              diagram={v.diagram}
              part={v.part}
              showLegend={isRevealed}
              interactive={isRevealed}
            />
          </div>
          <VisualZoomModal
            open={zoomOpen}
            onClose={() => setZoomOpen(false)}
            title={isRevealed ? (v.label || 'Skema Anatomi 2D') : 'Skema Anatomi 2D'}
            subtitle="Gunakan tombol + / − untuk memperbesar hingga 220% · tekan Esc untuk menutup"
          >
            <AnfisDiagram2D
              diagram={v.diagram}
              part={v.part}
              showLegend={isRevealed}
              interactive={isRevealed}
            />
          </VisualZoomModal>
        </>
      )}
    </figure>
  );
}
