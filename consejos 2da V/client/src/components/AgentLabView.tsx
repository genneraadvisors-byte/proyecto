import React, { useState } from 'react';
import { api } from '../services/api';
import { AuditReport } from '../types';

export const AgentLabView: React.FC = () => {
  // Reclutador State
  const [recruiterName, setRecruiterName] = useState('Dra. Elena Ramos');
  const [recruiterSpec, setRecruiterSpec] = useState('Finanzas y Auditoría');
  const [recruiterResult, setRecruiterResult] = useState<{ inviteUrl: string; suggestedPostCopy: string } | null>(null);
  const [loadingRecruiter, setLoadingRecruiter] = useState(false);

  // Secretario State
  const [transcriptText, setTranscriptText] = useState(
    "El Consejo debatió la estrategia de expansión regional. Se aprueba por unanimidad la partida presupuestal para consultoría y se comisiona a Finanzas para entregar el informe de liquidez antes del día 15."
  );
  const [minuteResult, setMinuteResult] = useState<string | null>(null);
  const [loadingSecretary, setLoadingSecretary] = useState(false);

  // Auditor State
  const [auditReport, setAuditReport] = useState<AuditReport | null>(null);
  const [loadingAuditor, setLoadingAuditor] = useState(false);

  // Handlers
  const handleRunRecruiter = async () => {
    setLoadingRecruiter(true);
    try {
      const res = await api.callRecruiterAgent(recruiterName, recruiterSpec);
      setRecruiterResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingRecruiter(false);
    }
  };

  const handleRunSecretary = async () => {
    setLoadingSecretary(true);
    try {
      const res = await api.callSecretaryAgent('', transcriptText);
      setMinuteResult(res.minuta);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingSecretary(false);
    }
  };

  const handleRunAuditor = async () => {
    setLoadingAuditor(true);
    try {
      const report = await api.callAuditorAgent();
      setAuditReport(report);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingAuditor(false);
    }
  };

  return (
    <div className="agent-lab-wrapper" id="agents-laboratory-view">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>ORQUESTACIÓN MULTI-AGENTE</div>
          <h2 className="section-title">Laboratorio de la Tríada de Agentes de IA</h2>
          <p className="section-desc">
            Prueba y ejecuta individualmente las capacidades de los 3 agentes autónomos de Gobierno Corporativo.
          </p>
        </div>
      </div>

      {/* Grid of 3 Agents */}
      <div className="agent-lab-grid">
        {/* Agent 1: Reclutador LinkedIn */}
        <div className="glass-panel agent-card">
          <div className="agent-icon-badge" style={{ background: 'rgba(245, 158, 11, 0.15)', border: '1px solid var(--border-gold)' }}>
            <span style={{ fontSize: '1.5rem' }}>💼</span>
          </div>
          <div className="badge badge-gold" style={{ width: 'fit-content', marginBottom: '0.5rem' }}>AGENTE 1</div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Agente Reclutador C-Suite</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            Genera enlaces de invitación con token criptográfico y redacta comunicados institucionales para la API de LinkedIn.
          </p>

          <div className="form-group">
            <label className="form-label">Nombre del Candidato Directivo</label>
            <input
              type="text"
              className="form-input"
              value={recruiterName}
              onChange={e => setRecruiterName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Especialidad / Comité</label>
            <input
              type="text"
              className="form-input"
              value={recruiterSpec}
              onChange={e => setRecruiterSpec(e.target.value)}
            />
          </div>

          <button
            className="btn btn-gold btn-sm"
            onClick={handleRunRecruiter}
            disabled={loadingRecruiter}
            style={{ marginBottom: '1rem' }}
          >
            {loadingRecruiter ? 'Generando invitación...' : 'Ejecutar Agente Reclutador 🚀'}
          </button>

          {recruiterResult && (
            <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', fontSize: '0.8rem' }}>
              <div style={{ fontWeight: 600, color: 'var(--gold-400)', marginBottom: '0.35rem' }}>Enlace con Token Seguro:</div>
              <div style={{ wordBreak: 'break-all', fontFamily: 'var(--font-mono)', color: '#93c5fd', marginBottom: '0.75rem' }}>
                {recruiterResult.inviteUrl}
              </div>
              <div style={{ fontWeight: 600, color: 'var(--gold-400)', marginBottom: '0.35rem' }}>Copy Institucional para LinkedIn:</div>
              <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'var(--font-sans)', color: 'var(--text-primary)', background: '#090d16', padding: '0.75rem', borderRadius: 'var(--radius-sm)' }}>
                {recruiterResult.suggestedPostCopy}
              </pre>
            </div>
          )}
        </div>

        {/* Agent 2: Secretario de Minutas */}
        <div className="glass-panel agent-card">
          <div className="agent-icon-badge" style={{ background: 'rgba(59, 130, 246, 0.15)', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
            <span style={{ fontSize: '1.5rem' }}>📜</span>
          </div>
          <div className="badge badge-blue" style={{ width: 'fit-content', marginBottom: '0.5rem' }}>AGENTE 2</div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Agente Secretario de Actas</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            Transforma deliberaciones en bruto de Google Meet en Actas Protocolarias alineadas a lineamientos CCE y OECD.
          </p>

          <div className="form-group">
            <label className="form-label">Fragmento de Deliberación / Transcripción</label>
            <textarea
              className="form-textarea"
              rows={4}
              value={transcriptText}
              onChange={e => setTranscriptText(e.target.value)}
            />
          </div>

          <button
            className="btn btn-gold btn-sm"
            onClick={handleRunSecretary}
            disabled={loadingSecretary}
            style={{ marginBottom: '1rem' }}
          >
            {loadingSecretary ? 'Estructurando Acta...' : 'Redactar Acta Formal 🤖'}
          </button>

          {minuteResult && (
            <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', maxHeight: '200px', overflowY: 'auto', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
              <pre style={{ whiteSpace: 'pre-wrap' }}>{minuteResult}</pre>
            </div>
          )}
        </div>

        {/* Agent 3: Auditor de Compromisos */}
        <div className="glass-panel agent-card">
          <div className="agent-icon-badge" style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <span style={{ fontSize: '1.5rem' }}>🛡️</span>
          </div>
          <div className="badge badge-green" style={{ width: 'fit-content', marginBottom: '0.5rem' }}>AGENTE 3</div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Agente Auditor de Acuerdos</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            Calcula el índice de cumplimiento institucional, evalúa riesgos y emite recomendaciones de gobernanza inmediata.
          </p>

          <button
            className="btn btn-gold btn-sm"
            onClick={handleRunAuditor}
            disabled={loadingAuditor}
            style={{ marginBottom: '1.25rem' }}
          >
            {loadingAuditor ? 'Ejecutando Auditoría...' : 'Generar Informe de Riesgos 🛡️'}
          </button>

          {auditReport && (
            <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Nivel de Riesgo Global:</span>
                <span className={`badge ${auditReport.nivelRiesgo === 'ALTO' ? 'badge-red' : 'badge-green'}`}>
                  {auditReport.nivelRiesgo}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span>Índice Cumplimiento:</span>
                <span style={{ fontWeight: 700, color: 'var(--gold-400)' }}>{auditReport.indiceCumplimiento}%</span>
              </div>

              <div style={{ fontWeight: 600, color: 'var(--gold-400)', marginBottom: '0.35rem' }}>Recomendaciones del Auditor:</div>
              <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {auditReport.recomendacionesAuditor.map((rec, i) => (
                  <li key={i} style={{ marginBottom: '0.3rem' }}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
