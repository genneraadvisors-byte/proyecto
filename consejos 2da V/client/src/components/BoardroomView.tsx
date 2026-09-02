import React, { useState } from 'react';
import { Junta, Consejero } from '../types';

interface BoardroomViewProps {
  juntas: Junta[];
  selectedJunta: Junta | null;
  consejeros: Consejero[];
  onSelectJunta: (junta: Junta) => void;
  onGenerateMinute: (juntaId: string, transcript: string) => Promise<void>;
  onOpenSchedule: () => void;
}

const SAMPLE_TRANSCRIPTS = [
  "Presidente del Consejo: 'Damos inicio a la sesión formal. En el primer punto, revisamos los estados financieros trimestrales donde logramos un margen bruto del 24%...'",
  "Lic. Roberto Garza Sada (CFO): 'Sugiero asegurar una línea de crédito revolvente contingente de al menos 3 millones para mitigar fluctuaciones de capital de trabajo en el último trimestre...'",
  "Dra. Valeria Montesinos (Tech Advisor): 'En cuanto a la adopción de IA y nube, es fundamental implementar primero la política de ciberseguridad y gobernanza de datos para cumplir con la normativa...'",
  "Mtro. Alejandro Bañuelos (Secretario): 'Queda asentado en acta el acuerdo unánime para autorizar la partida de ciberseguridad y programar la auditoría de riesgos para la próxima sesión ordinaria.'"
];

export const BoardroomView: React.FC<BoardroomViewProps> = ({
  juntas,
  selectedJunta,
  consejeros,
  onSelectJunta,
  onGenerateMinute,
  onOpenSchedule
}) => {
  const activeJunta = selectedJunta || juntas[0] || null;
  const [isSimulatingSpeech, setIsSimulatingSpeech] = useState(false);
  const [currentSpeechIndex, setCurrentSpeechIndex] = useState(0);
  const [transcriptAccumulated, setTranscriptAccumulated] = useState<string[]>([]);
  const [isGeneratingMinute, setIsGeneratingMinute] = useState(false);

  const startLiveSimulation = () => {
    setIsSimulatingSpeech(true);
    setTranscriptAccumulated([]);
    let idx = 0;
    
    const interval = setInterval(() => {
      if (idx < SAMPLE_TRANSCRIPTS.length) {
        setTranscriptAccumulated(prev => [...prev, SAMPLE_TRANSCRIPTS[idx]]);
        setCurrentSpeechIndex(idx);
        idx++;
      } else {
        clearInterval(interval);
        setIsSimulatingSpeech(false);
      }
    }, 2200);
  };

  const handleGenerateMinute = async () => {
    if (!activeJunta) return;
    setIsGeneratingMinute(true);
    const fullTranscript = transcriptAccumulated.length > 0 
      ? transcriptAccumulated.join('\n\n')
      : "Sesión celebrada con la deliberación sobre gobernanza, planeación presupuestaria y acuerdos estratégicos.";
    
    await onGenerateMinute(activeJunta.id, fullTranscript);
    setIsGeneratingMinute(false);
  };

  const printMinute = () => {
    window.print();
  };

  return (
    <div className="boardroom-view-wrapper" id="boardroom-view">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>GOOGLE MEET & AGENTES IA</div>
          <h2 className="section-title">Sala de Juntas de Consejo & Simulador</h2>
          <p className="section-desc">
            Orquesta sesiones virtuales, captura transcripciones en vivo y genera actas protocolarias con validez institucional.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-gold btn-sm" onClick={onOpenSchedule} id="btn-schedule-meeting-boardroom">
            📅 Nueva Junta
          </button>
        </div>
      </div>

      {/* Meeting Selector Bar */}
      <div className="glass-panel" style={{ padding: '1rem 1.5rem', marginBottom: '1.75rem', display: 'flex', alignItems: 'center', gap: '1rem', overflowX: 'auto' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, whiteSpace: 'nowrap' }}>
          SELECCIONAR SESIÓN:
        </span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {juntas.map(j => (
            <button
              key={j.id}
              className={`btn btn-sm ${activeJunta?.id === j.id ? 'btn-gold' : 'btn-outline'}`}
              onClick={() => onSelectJunta(j)}
            >
              {j.estado === 'COMPLETED' ? '✅' : '📅'} {j.titulo.slice(0, 32)}...
            </button>
          ))}
        </div>
      </div>

      {activeJunta ? (
        <div className="boardroom-grid">
          {/* Left Column: Virtual Meet Simulator Screen */}
          <div className="glass-panel meet-screen">
            {/* Top Bar */}
            <div style={{ background: '#0f172a', padding: '0.75rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="status-dot" style={{ background: isSimulatingSpeech ? '#ef4444' : '#10b981' }} />
                <span style={{ fontSize: '0.825rem', fontWeight: 600 }}>
                  {isSimulatingSpeech ? '🔴 Transmitiendo y Grabando en Directo' : 'Google Meet Conectado'}
                </span>
              </div>
              <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>
                {consejeros.length} Consejeros en Sala
              </span>
            </div>

            {/* Video Stage */}
            <div className="meet-screen-video">
              <div className="meet-active-avatar">
                🏛️
              </div>
              <div className="meet-speaker-name">
                {isSimulatingSpeech 
                  ? SAMPLE_TRANSCRIPTS[currentSpeechIndex].split(':')[0]
                  : activeJunta.titulo}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {isSimulatingSpeech ? 'Intervención activa en la deliberación colegiada' : 'Sala lista para comenzar deliberaciones formales'}
              </div>

              {/* Real-time speech caption box */}
              {isSimulatingSpeech && (
                <div className="meet-transcript-live">
                  💬 <strong>Transcripción IA:</strong> "{SAMPLE_TRANSCRIPTS[currentSpeechIndex]}"
                </div>
              )}
            </div>

            {/* Meet Bottom Controls */}
            <div className="meet-bar-controls">
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={startLiveSimulation}
                  disabled={isSimulatingSpeech}
                  id="btn-simulate-speech"
                >
                  {isSimulatingSpeech ? '🎙️ Grabando sesión...' : '🎙️ Simular Diálogo en Vivo'}
                </button>
                <a
                  href={activeJunta.enlace_google_meet}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  Abrir Meet 🔗
                </a>
              </div>

              <button
                className="btn btn-gold btn-sm"
                onClick={handleGenerateMinute}
                disabled={isGeneratingMinute}
                id="btn-generate-ai-minute"
              >
                {isGeneratingMinute ? '⚡ Procesando con Agente IA...' : '🤖 Redactar Acta Formal'}
              </button>
            </div>
          </div>

          {/* Right Column: AI Official Minute Document */}
          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem' }}>Acta Formal de Consejo (OECD / CCE)</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {activeJunta.minuta_markdown ? '✅ Acta protocolizada y archivada' : 'Borrador pendiente de redacción por Agente Secretario'}
                </span>
              </div>

              {activeJunta.minuta_markdown && (
                <button className="btn btn-outline btn-sm" onClick={printMinute}>
                  🖨️ Imprimir / Guardar PDF
                </button>
              )}
            </div>

            <div className="minute-viewer">
              {activeJunta.minuta_markdown ? (
                activeJunta.minuta_markdown
              ) : (
                <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                  <p style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>📋</p>
                  <p>Aún no se ha generado el acta para esta sesión.</p>
                  <p style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>
                    Presiona <strong>"Simular Diálogo en Vivo"</strong> y luego <strong>"Redactar Acta Formal"</strong> para que el Agente Secretario de IA procese la deliberación y estructure el documento formal.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
