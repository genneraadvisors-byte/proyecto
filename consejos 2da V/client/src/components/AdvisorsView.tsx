import React, { useState } from 'react';
import { Consejero, AdvisorTier } from '../types';

interface AdvisorsViewProps {
  consejeros: Consejero[];
  onOpenInvite: () => void;
  onEmitCertificate: (consejeroId: string) => void;
  onViewCertificate: (consejero: Consejero) => void;
  onDeleteConsejero: (id: string) => void;
}

export const AdvisorsView: React.FC<AdvisorsViewProps> = ({
  consejeros,
  onOpenInvite,
  onEmitCertificate,
  onViewCertificate,
  onDeleteConsejero
}) => {
  const [filter, setFilter] = useState<'ALL' | AdvisorTier>('ALL');

  const filtered = consejeros.filter(c => {
    if (filter === 'ALL') return true;
    return c.modalidad_mentoria === filter;
  });

  return (
    <div className="advisors-wrapper" id="advisors-directory-view">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>GOBIERNO CORPORATIVO</div>
          <h2 className="section-title">Directorio de Altos Directivos C-Suite</h2>
          <p className="section-desc">
            Mentores y Consejeros Independientes que aportan rigor, estrategia y gobernanza a la PYME.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {/* Filters */}
          <div className="nav-tabs" style={{ padding: '0.2rem' }}>
            <button
              className={`nav-tab-btn ${filter === 'ALL' ? 'active' : ''}`}
              onClick={() => setFilter('ALL')}
            >
              Todos ({consejeros.length})
            </button>
            <button
              className={`nav-tab-btn ${filter === 'PRO_BONO' ? 'active' : ''}`}
              onClick={() => setFilter('PRO_BONO')}
            >
              Pro-Bono
            </button>
            <button
              className={`nav-tab-btn ${filter === 'PAID_MENTOR' ? 'active' : ''}`}
              onClick={() => setFilter('PAID_MENTOR')}
            >
              Remunerados
            </button>
          </div>

          <button className="btn btn-gold" onClick={onOpenInvite} id="btn-invite-advisor-directory">
            + Invitar Directivo 👔
          </button>
        </div>
      </div>

      {/* Grid of Advisors */}
      <div className="advisor-grid">
        {filtered.map(consejero => {
          const initials = consejero.nombre_completo
            .split(' ')
            .filter(n => !['Lic.', 'Dra.', 'Dr.', 'Mtro.', 'Ing.'].includes(n))
            .slice(0, 2)
            .map(n => n[0])
            .join('');

          const milestoneProgress = Math.min((consejero.total_asesorias_completadas / 5) * 100, 100);
          const hasReachedMilestone = consejero.total_asesorias_completadas >= 5;

          return (
            <div key={consejero.id} className="glass-panel advisor-card">
              <div>
                <div className="advisor-top">
                  <div className="advisor-avatar">
                    {initials || 'CD'}
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h3 className="advisor-name">{consejero.nombre_completo}</h3>
                      <button
                        onClick={() => onDeleteConsejero(consejero.id)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1rem' }}
                        title="Remover consejero"
                      >
                        &times;
                      </button>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gold-400)', fontWeight: 600, marginBottom: '0.2rem' }}>
                      {consejero.rol_en_consejo || 'Consejero Independiente'}
                    </div>
                    <p className="advisor-headline">{consejero.headline_puesto}</p>
                  </div>
                </div>

                {/* Badges */}
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                  <span className={`badge ${consejero.modalidad_mentoria === 'PRO_BONO' ? 'badge-green' : 'badge-gold'}`}>
                    {consejero.modalidad_mentoria === 'PRO_BONO' ? '🤝 Pro-Bono (Voluntario)' : `💼 Remunerado ($${consejero.tarifa_sesion}/sesión)`}
                  </span>
                  {consejero.hitos_certificados_emitidos > 0 && (
                    <span className="badge badge-blue">
                      🏅 Certificado Emitido
                    </span>
                  )}
                </div>

                {/* Milestones to 5 sessions */}
                <div className="advisor-milestones">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Hito de Certificación C-Suite:</span>
                    <span style={{ fontWeight: 700, color: hasReachedMilestone ? '#34d399' : 'var(--gold-400)' }}>
                      {consejero.total_asesorias_completadas} / 5 Sesiones
                    </span>
                  </div>
                  <div className="milestone-progress-bar">
                    <div
                      className="milestone-progress-fill"
                      style={{ width: `${milestoneProgress}%` }}
                    />
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'right' }}>
                    {hasReachedMilestone ? '✅ Meta de 5 asesorías cumplida' : `Faltan ${5 - consejero.total_asesorias_completadas} sesiones para la certificación`}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="advisor-footer">
                <a
                  href={consejero.linkedin_profile_url || 'https://linkedin.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  Perfil LinkedIn 🔗
                </a>

                {hasReachedMilestone ? (
                  <button
                    className="btn btn-gold btn-sm"
                    onClick={() => {
                      if (consejero.hitos_certificados_emitidos > 0) {
                        onViewCertificate(consejero);
                      } else {
                        onEmitCertificate(consejero.id);
                      }
                    }}
                  >
                    {consejero.hitos_certificados_emitidos > 0 ? 'Ver Certificado 📜' : 'Emitir Certificado 🏅'}
                  </button>
                ) : (
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      // Add advisory session test
                      consejero.total_asesorias_completadas += 1;
                    }}
                    title="Simular registro de asistencia a junta de consejo"
                  >
                    + Registrar Sesión
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
