import React from 'react';
import { DashboardStats, Junta, Compromiso, PlanType } from '../types';

interface DashboardViewProps {
  stats: DashboardStats | null;
  juntas: Junta[];
  compromisos: Compromiso[];
  onUpdatePlan: (plan: PlanType) => void;
  onNavigate: (view: any) => void;
  onSelectJunta: (junta: Junta) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  stats,
  juntas,
  compromisos,
  onUpdatePlan,
  onNavigate,
  onSelectJunta
}) => {
  if (!stats) {
    return (
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
        <p>Cargando información del Consejo de Administración...</p>
      </div>
    );
  }

  const { empresa, compromisos_resumen } = stats;
  const nextMeeting = juntas.find(j => j.estado === 'SCHEDULED');
  const urgentActions = compromisos.filter(c => c.estatus === 'OVERDUE' || c.estatus === 'IN_PROGRESS').slice(0, 3);

  return (
    <div className="dashboard-wrapper" id="portal-pyme-dashboard">
      {/* Hero Welcome Banner */}
      <div className="glass-panel" style={{ padding: '2rem 2.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <span className="badge badge-gold">
                Plan {empresa.plan_activo === 'BASIC_1' ? 'Básico (1 Directivo)' : (empresa.plan_activo === 'GROWTH_3' ? 'Crecimiento (3 Directivos)' : 'Consolidación (5 Directivos)')}
              </span>
              <span className="badge badge-blue">{empresa.industria}</span>
            </div>
            <h1 style={{ fontSize: '2.1rem', marginBottom: '0.4rem' }}>
              {empresa.nombre_comercial}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {empresa.razon_social} &bull; RFC: <span style={{ fontFamily: 'var(--font-mono)' }}>{empresa.rfc_o_tax_id}</span>
            </p>
          </div>

          {/* Quick Plan Switcher */}
          <div style={{ background: 'rgba(15, 23, 42, 0.7)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
              CAMBIAR PLAN PYME:
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                className={`btn btn-sm ${empresa.plan_activo === 'BASIC_1' ? 'btn-gold' : 'btn-outline'}`}
                onClick={() => onUpdatePlan('BASIC_1')}
                title="Plan Básico: 1 Consejero Independiente"
                id="btn-plan-basic"
              >
                1 Consejero
              </button>
              <button
                className={`btn btn-sm ${empresa.plan_activo === 'GROWTH_3' ? 'btn-gold' : 'btn-outline'}`}
                onClick={() => onUpdatePlan('GROWTH_3')}
                title="Plan Crecimiento: 3 Consejeros Especializados"
                id="btn-plan-growth"
              >
                3 Consejeros
              </button>
              <button
                className={`btn btn-sm ${empresa.plan_activo === 'ENTERPRISE_5' ? 'btn-gold' : 'btn-outline'}`}
                onClick={() => onUpdatePlan('ENTERPRISE_5')}
                title="Plan Consolidación: 5 Consejeros y Comités"
                id="btn-plan-enterprise"
              >
                5 Consejeros
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="kpi-grid">
        {/* KPI 1: Índice de Cumplimiento */}
        <div className="glass-panel kpi-card" id="kpi-cumplimiento">
          <div className="kpi-header">
            <span className="kpi-title">Cumplimiento Acuerdos</span>
            <span className={`badge ${stats.indice_cumplimiento >= 80 ? 'badge-green' : 'badge-red'}`}>
              OECD / CCE
            </span>
          </div>
          <div className="kpi-value gold-text">
            {stats.indice_cumplimiento}%
          </div>
          <div className="kpi-subtext">
            {compromisos_resumen.completados} de {compromisos_resumen.total} compromisos concluidos
          </div>
        </div>

        {/* KPI 2: Directivos Asignados */}
        <div className="glass-panel kpi-card" id="kpi-consejeros">
          <div className="kpi-header">
            <span className="kpi-title">Quórum de Consejeros</span>
            <span className="badge badge-gold">
              Cupo {stats.total_consejeros} / {stats.max_consejeros}
            </span>
          </div>
          <div className="kpi-value">
            {stats.total_consejeros}
            <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}> / {stats.max_consejeros}</span>
          </div>
          <div className="kpi-subtext">
            {stats.consejeros_pro_bono} Pro-Bono &bull; {stats.consejeros_remunerados} Remunerados
          </div>
        </div>

        {/* KPI 3: Juntas y Sesiones */}
        <div className="glass-panel kpi-card" id="kpi-juntas">
          <div className="kpi-header">
            <span className="kpi-title">Sesiones Celebradas</span>
            <span className="badge badge-blue">Google Meet</span>
          </div>
          <div className="kpi-value">
            {stats.juntas_completadas}
            <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}> / {stats.total_juntas}</span>
          </div>
          <div className="kpi-subtext">
            {nextMeeting ? `Próxima: ${new Date(nextMeeting.fecha_programada).toLocaleDateString('es-MX')}` : 'Sin sesiones pendientes'}
          </div>
        </div>

        {/* KPI 4: Acuerdos en Riesgo */}
        <div className="glass-panel kpi-card" id="kpi-riesgos">
          <div className="kpi-header">
            <span className="kpi-title">Semáforo de Auditoría</span>
            <span className={`badge ${compromisos_resumen.vencidos > 0 ? 'badge-red' : 'badge-green'}`}>
              {compromisos_resumen.vencidos > 0 ? 'Alerta' : 'En Regla'}
            </span>
          </div>
          <div className={`kpi-value ${compromisos_resumen.vencidos > 0 ? 'text-danger' : 'gold-text'}`} style={{ color: compromisos_resumen.vencidos > 0 ? '#f87171' : '#34d399' }}>
            {compromisos_resumen.vencidos}
          </div>
          <div className="kpi-subtext">
            {compromisos_resumen.enProceso} acuerdos en curso &bull; {compromisos_resumen.porHacer} por iniciar
          </div>
        </div>
      </div>

      {/* Main Grid: Upcoming Meetings & High Priority Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.75rem' }}>
        {/* Next Scheduled Meeting / Simulator CTA */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem' }}>Próxima Sesión de Consejo</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Orquestada con Google Meet y Agente Secretario IA</p>
            </div>
            <button className="btn btn-gold btn-sm" onClick={() => onNavigate('boardroom')} id="btn-enter-boardroom">
              Ingresar a la Sala 📹
            </button>
          </div>

          {nextMeeting ? (
            <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-gold)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <span className="badge badge-gold">PROGRAMADA</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Duración aprox: {nextMeeting.duracion_estimada_min} minutos
                </span>
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{nextMeeting.titulo}</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                {nextMeeting.resumen_estrategico || 'Revisión y toma de decisiones colegiadas.'}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--gold-400)' }}>
                  📅 {new Date(nextMeeting.fecha_programada).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })}
                </div>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    onSelectJunta(nextMeeting);
                    onNavigate('boardroom');
                  }}
                  id="btn-simulate-meet"
                >
                  Iniciar con Agente IA 🤖
                </button>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
              <p>No hay juntas programadas actualmente.</p>
            </div>
          )}
        </div>

        {/* Priority Actions */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem' }}>Auditoría Inmediata</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Compromisos que requieren seguimiento</p>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => onNavigate('kanban')} id="btn-view-kanban">
              Ver Matriz Kanban 📋
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {urgentActions.map(action => (
              <div
                key={action.id}
                style={{
                  background: 'rgba(15, 23, 42, 0.5)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.35rem' }}>
                    <span className={`badge ${action.estatus === 'OVERDUE' ? 'badge-red' : 'badge-blue'}`}>
                      {action.estatus === 'OVERDUE' ? 'VENCIDO' : 'EN PROCESO'}
                    </span>
                    <span className="badge badge-gold">{action.impacto_estrategico}</span>
                  </div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{action.descripcion}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    Responsable: {action.responsable_nombre} &bull; Límite: {action.fecha_limite}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
