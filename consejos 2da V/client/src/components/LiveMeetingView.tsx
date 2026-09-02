import React, { useState, useEffect } from 'react';
import { Junta, Consejero } from '../types';

interface LiveMeetingViewProps {
  junta: Junta | null;
  consejeros: Consejero[];
  onFinishMeeting: (juntaId: string, transcript: string) => Promise<void>;
  onBack: () => void;
}

const DIALOGUES = [
  { speaker: "Lic. Roberto Garza Sada (CFO)", text: "Damos inicio formal a la sesión. Al cierre de mes, el flujo de caja operativo presenta un superávit del 14%, aunque recomiendo proteger la tesorería." },
  { speaker: "Dra. Valeria Montesinos (Tech)", text: "Totalmente de acuerdo, Roberto. Respecto al proyecto de automatización con IA, hemos validado la arquitectura en la nube con cero vulnerabilidades críticas." },
  { speaker: "Director General (PYME)", text: "¿Podemos autorizar la inversión para la siguiente etapa de escalamiento comercial antes del día 15?" },
  { speaker: "Mtro. Alejandro Bañuelos (Gov)", text: "Conforme a las mejores prácticas de gobierno corporativo CCE y OECD, someto a votación la aprobación presupuestal condicionada a auditoría quincenal." },
  { speaker: "Lic. Roberto Garza Sada (CFO)", text: "Voto a favor. Asumo el compromiso de entregar el informe de liquidez y proyecciones Q4 en 10 días hábiles." },
  { speaker: "Mtro. Alejandro Bañuelos (Gov)", text: "Aprobado por unanimidad. El Agente Secretario de IA queda instruido para estructurar el acta protocolaria." }
];

export const LiveMeetingView: React.FC<LiveMeetingViewProps> = ({
  junta,
  onFinishMeeting,
  onBack
}) => {
  const [activeSpeakerIndex, setActiveSpeakerIndex] = useState(0);
  const [transcriptStream, setTranscriptStream] = useState<Array<{ speaker: string; text: string; time: string }>>([]);
  const [isFinishing, setIsFinishing] = useState(false);

  useEffect(() => {
    // Add initial dialogue
    setTranscriptStream([
      {
        speaker: DIALOGUES[0].speaker,
        text: DIALOGUES[0].text,
        time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      }
    ]);

    let step = 1;
    const interval = setInterval(() => {
      if (step < DIALOGUES.length) {
        const item = DIALOGUES[step];
        setTranscriptStream(prev => [
          ...prev,
          {
            speaker: item.speaker,
            text: item.text,
            time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
          }
        ]);
        setActiveSpeakerIndex(step % 4);
        step++;
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleFinish = async () => {
    setIsFinishing(true);
    const fullTranscript = transcriptStream.map(t => `${t.speaker}: "${t.text}"`).join('\n\n');
    const juntaId = junta ? junta.id : 'j-2026-01';
    await onFinishMeeting(juntaId, fullTranscript);
  };

  return (
    <div className="live-meeting-wrapper" id="view-live-meeting">
      {/* Top Controls Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <button className="btn btn-outline btn-sm" onClick={onBack} style={{ marginBottom: '0.5rem' }}>
            ← Volver al Tablero
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="badge badge-red">
              <span className="pulse-dot rose" style={{ marginRight: '0.35rem' }}></span>
              EN VIVO - GOOGLE MEET CONECTADO
            </span>
          </div>
          <h2 style={{ fontSize: '1.75rem', marginTop: '0.25rem' }}>
            {junta ? junta.titulo : 'Sesión Ordinaria de Consejo de Administración'}
          </h2>
        </div>

        <button
          className="btn btn-gold btn-lg"
          onClick={handleFinish}
          disabled={isFinishing}
          id="btn-finish-meeting-flow-b"
        >
          {isFinishing ? '⚡ Generando Minuta con IA...' : '🔴 Finalizar Junta y Disparar Flujo B (Minuta con IA)'}
        </button>
      </div>

      {/* Main Video Grid & Live Transcript Container */}
      <div className="meeting-live-container">
        {/* Left: 4 Video Tiles Grid */}
        <div className="meeting-video-grid">
          {/* Tile 1 */}
          <div className={`video-tile ${activeSpeakerIndex === 0 ? 'speaking' : ''}`}>
            <div className="avatar-bubble" style={{ background: 'linear-gradient(135deg, #1e3a8a, #0f172a)' }}>
              RG
            </div>
            <div className="tile-name">
              <span className="pulse-dot"></span> Lic. Roberto Garza Sada (CFO)
            </div>
          </div>

          {/* Tile 2 */}
          <div className={`video-tile ${activeSpeakerIndex === 1 ? 'speaking' : ''}`}>
            <div className="avatar-bubble" style={{ background: 'linear-gradient(135deg, #7c3aed, #db2777)' }}>
              VM
            </div>
            <div className="tile-name">
              <span className="pulse-dot"></span> Dra. Valeria Montesinos (Tech)
            </div>
          </div>

          {/* Tile 3 */}
          <div className={`video-tile ${activeSpeakerIndex === 2 ? 'speaking' : ''}`}>
            <div className="avatar-bubble" style={{ background: 'linear-gradient(135deg, #d97706, #f59e0b)' }}>
              DG
            </div>
            <div className="tile-name">
              <span className="pulse-dot"></span> Director General (PYME)
            </div>
          </div>

          {/* Tile 4 */}
          <div className={`video-tile ${activeSpeakerIndex === 3 ? 'speaking' : ''}`}>
            <div className="avatar-bubble" style={{ background: 'linear-gradient(135deg, #059669, #10b981)' }}>
              AB
            </div>
            <div className="tile-name">
              <span className="pulse-dot"></span> Mtro. Alejandro Bañuelos (Gov)
            </div>
          </div>
        </div>

        {/* Right: Real-time Whisper AI Transcript Stream */}
        <div className="meeting-ai-sidebar glass-panel">
          <div className="ai-sidebar-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.1rem' }}>🎙️</span>
              <strong style={{ fontSize: '0.9rem' }}>Transcripción Activa (Whisper / Meet)</strong>
            </div>
            <span className="badge badge-green">En Línea</span>
          </div>

          <div className="transcript-stream" id="live-transcript-stream">
            {transcriptStream.map((item, idx) => (
              <div key={idx} className="transcript-bubble">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.75rem' }}>
                  <strong style={{ color: 'var(--gold-400)' }}>{item.speaker}</strong>
                  <span style={{ color: 'var(--text-muted)' }}>{item.time}</span>
                </div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.85rem', lineHeight: 1.45 }}>
                  "{item.text}"
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
