import React from 'react';
import { DashboardStats, Junta, Compromiso, PlanType, CommitmentStatus, ViewType } from '../types';

interface DashboardViewProps {
  stats: DashboardStats | null;
  juntas: Junta[];
  compromisos: Compromiso[];
  onUpdatePlan: (plan: PlanType) => void;
  onNavigate: (view: ViewType) => void;
  onSelectJunta: (junta: Junta) => void;
  onStartLiveMeeting: (junta: Junta) => void;
  onViewMinute: (junta: Junta) => void;
  onUpdateCommitmentStatus: (id: string, newStatus: CommitmentStatus) => void;
  onOpenSchedule: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  stats,
  juntas,
  compromisos,
  onUpdatePlan,
  onNavigate,
  onStartLiveMeeting,
  onViewMinute,
  onUpdateCommitmentStatus,
  onOpenSchedule
}) => {
  if (!stats) {
    return (
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
        <p>Cargando información del Consejo de Administración...</p>
      </div>
    );
  }

  const { empresa, compromisos_resumen } = stats;

  const planMap = {
    BASIC_1: 'Plan Básico (1 Consejero)',
    GROWTH_3: 'Plan Crecimiento (3 Consejeros)',
    ENTERPRISE_5: 'Plan Consolidación (5 Consejeros)'
  };

  return (
    <div className="dashboard-wrapper" id="view-dashboard">
      {/* Header with Title & Quick Action Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
            <span className="badge badge-gold">
              <span className="pulse-dot amber"></span> {planMap[empresa.plan_activo]}
            </span>
            <span className="badge badge-blue">{empresa.industria}</span>
          </div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem' }}>
            Tablero de Gobierno Corporativo
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {empresa.nombre_comercial} &bull; Monitoreo en tiempo real de juntas, acuerdos y efectividad del consejo.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button className="btn btn-outline btn-sm" onClick={onOpenSchedule} id="dashboard-btn-schedule">
            📅 Agendar Junta
          </button>
          <button
            className="btn btn-gold btn-sm"
            onClick={() => onStartLiveMeeting(juntas[0] || null)}
            id="dashboard-btn-live-meeting"
          >
            ▶ Simular Junta en Vivo 🔴
          </button>
        </div>
      </div>

      {/* Plan Switcher Bar */}
      <div className="glass-panel" style={{ padding: '1rem 1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>TAMAÑO DEL CONSEJO:</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Límite activo: <strong>{empresa.max_consejeros} directivos</strong>
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={`btn btn-sm ${empresa.plan_activo === 'BASIC_1' ? 'btn-gold' : 'btn-outline'}`}
            onClick={() => onUpdatePlan('BASIC_1')}
          >
            1 Consejero
          </button>
          <button
            className={`btn btn-sm ${empresa.plan_activo === 'GROWTH_3' ? 'btn-gold' : 'btn-outline'}`}
            onClick={() => onUpdatePlan('GROWTH_3')}
          >
            3 Consejeros (Recomendado)
          </button>
          <button
            className={`btn btn-sm ${empresa.plan_activo === 'ENTERPRISE_5' ? 'btn-gold' : 'btn-outline'}`}
            onClick={() => onUpdatePlan('ENTERPRISE_5')}
          >
            5 Consejeros
          </button>
        </div>
      </div>

      {/* 4 Metric Cards Grid from V1 */}
      <div className="kpi-grid" style={{ marginBottom: '2.5rem' }}>
        {/* Metric 1 */}
        <div className="glass-panel kpi-card" id="metric-card-compliance">
          <div className="kpi-header">
            <span className="kpi-title">Índice Cumplimiento</span>
            <span className="badge badge-green">OECD / CCE</span>
          </div>
          <div className="kpi-value gold-text">{stats.indice_cumplimiento}%</div>
          <div className="kpi-subtext">Acuerdos ejecutados a tiempo</div>
        </div>

        {/* Metric 2 */}
        <div className="glass-panel kpi-card" id="metric-card-completed">
          <div className="kpi-header">
            <span className="kpi-title">Compromisos Resueltos</span>
            <span className="badge badge-blue">Auditados</span>
          </div>
          <div className="kpi-value" style={{ color: '#60a5fa' }}>{compromisos_resumen.completados}</div>
          <div className="kpi-subtext">Tareas auditadas con éxito</div>
        </div>

        {/* Metric 3 */}
        <div className="glass-panel kpi-card" id="metric-card-pending">
          <div className="kpi-header">
            <span className="kpi-title">En Seguimiento</span>
            <span className="badge badge-gold">En Curso</span>
          </div>
          <div className="kpi-value gold-text">{compromisos_resumen.enProceso + compromisos_resumen.porHacer}</div>
          <div className="kpi-subtext">Acciones activas en curso</div>
        </div>

        {/* Metric 4 */}
        <div className="glass-panel kpi-card" id="metric-card-advisors">
          <div className="kpi-header">
            <span className="kpi-title">Consejeros Activos</span>
            <span className="badge badge-purple">Quórum</span>
          </div>
          <div className="kpi-value" style={{ color: '#c084fc' }}>
            {stats.total_consejeros} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>/ {stats.max_consejeros}</span>
          </div>
          <div className="kpi-subtext">Capacidad de plan al 100%</div>
        </div>
      </div>

      {/* Section: Sesiones de Consejo (Juntas Recientes y Agendadas) */}
      <div style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem' }}>Sesiones de Consejo de Administración</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Ciclo de vida de juntas orquestadas con Google Meet y actas automatizadas.
            </p>
          </div>
          <button className="btn btn-outline btn-sm" onClick={onOpenSchedule}>
            + Agendar Sesión
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.25rem' }}>
          {juntas.map(junta => {
            const isCompleted = junta.estado === 'COMPLETED';
            return (
              <div key={junta.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span className={`badge ${isCompleted ? 'badge-green' : 'badge-gold'}`}>
                      {isCompleted ? '✓ Concluida' : '📅 Programada'}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {junta.duracion_estimada_min} min
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>{junta.titulo}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    {junta.resumen_estrategico || 'Revisión y deliberación de acuerdos institucionales.'}
                  </p>

                  <div style={{ fontSize: '0.78rem', color: 'var(--gold-400)', marginBottom: '1.25rem' }}>
                    📅 {new Date(junta.fecha_programada).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <a
                    href={junta.enlace_google_meet}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    Google Meet 🔗
                  </a>

                  <button
                    className="btn btn-gold btn-sm"
                    onClick={() => onStartLiveMeeting(junta)}
                  >
                    ▶ Simular en Vivo 🔴
                  </button>

                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => onViewMinute(junta)}
                  >
                    {junta.minuta_markdown ? 'Ver Minuta Formal 📜' : 'Borrador Minuta 📝'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section: Matriz de Compromisos y Tareas (Agente Auditor) Table */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem' }}>Matriz de Compromisos y Tareas (Agente Auditor)</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Actualizado automáticamente desde las deliberaciones de Google Meet.
            </p>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => onNavigate('kanban')}>
            Ver Vista Kanban 📋
          </button>
        </div>

        <div className="glass-panel" style={{ overflowX: 'auto', padding: '1rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '0.85rem 1rem' }}>Acción / Compromiso Estratégico</th>
                <th style={{ padding: '0.85rem 1rem' }}>Responsable</th>
                <th style={{ padding: '0.85rem 1rem' }}>Impacto</th>
                <th style={{ padding: '0.85rem 1rem' }}>Fecha Límite</th>
                <th style={{ padding: '0.85rem 1rem' }}>Estatus (Auditor)</th>
              </tr>
            </thead>
            <tbody>
              {compromisos.map(item => (
                <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ fontWeight: 600, color: '#fff' }}>{item.descripcion}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: {item.id}</div>
                  </td>
                  <td style={{ padding: '1rem', color: '#93c5fd', fontWeight: 500 }}>
                    {item.responsable_nombre}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge ${item.impacto_estrategico === 'ALTO' ? 'badge-red' : (item.impacto_estrategico === 'MEDIO' ? 'badge-blue' : 'badge-green')}`}>
                      {item.impacto_estrategico}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                    {item.fecha_limite}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <select
                      className="form-select"
                      style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem', width: 'auto' }}
                      value={item.estatus}
                      onChange={e => onUpdateCommitmentStatus(item.id, e.target.value as CommitmentStatus)}
                    >
                      <option value="TODO">Por Hacer</option>
                      <option value="IN_PROGRESS">En Proceso</option>
                      <option value="COMPLETED">Completado</option>
                      <option value="OVERDUE">Vencido</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
