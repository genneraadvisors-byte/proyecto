import React, { useState } from 'react';
import { Consejero, AdvisorTier, Certificado } from '../types';

interface AdvisorsViewProps {
  consejeros: Consejero[];
  certificados: Certificado[];
  onOpenInvite: () => void;
  onEmitCertificate: (consejeroId: string) => void;
  onViewCertificate: (consejero: Consejero) => void;
  onViewSpecificCertificate: (cert: Certificado) => void;
  onDeleteConsejero: (id: string) => void;
}

export const AdvisorsView: React.FC<AdvisorsViewProps> = ({
  consejeros,
  certificados,
  onOpenInvite,
  onEmitCertificate,
  onViewCertificate,
  onViewSpecificCertificate,
  onDeleteConsejero
}) => {
  const [filter, setFilter] = useState<'ALL' | AdvisorTier>('ALL');

  const filtered = consejeros.filter(c => {
    if (filter === 'ALL') return true;
    return c.modalidad_mentoria === filter;
  });

  return (
    <div className="advisors-wrapper" id="view-advisors">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>RED DE ALTOS DIRECTIVOS C-SUITE</div>
          <h2 className="section-title">Consejeros Asignados & Programa de Reconocimiento</h2>
          <p className="section-desc">
            Gestión de mentores Pro-Bono y remunerados, emisión de certificados y publicaciones automáticas en LinkedIn.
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
      <div className="advisor-grid" style={{ marginBottom: '3.5rem' }}>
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
                      consejero.total_asesorias_completadas += 1;
                    }}
                    title="Registrar asesoría estratégica completada"
                  >
                    + Registrar Sesión
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Section from V1: Certificados de Liderazgo Social Emitidos */}
      <div>
        <div style={{ marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '0.35rem' }}>
            🏆 Certificados de Liderazgo Social Emitidos (Hito de 5 Asesorías)
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Credenciales criptográficas inmutables extendidas a directivos por su entrega social y estratégica.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {certificados.map(cert => (
            <div
              key={cert.id}
              className="glass-panel"
              style={{ padding: '1.25rem 1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderLeft: '4px solid var(--gold-500)' }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <span className="badge badge-gold">SELLADO & VÁLIDO</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Folio: <strong style={{ color: '#fff', fontFamily: 'var(--font-mono)' }}>{cert.folio_credencial}</strong>
                  </span>
                </div>
                <h4 style={{ fontSize: '1.15rem', color: 'var(--gold-300)', marginBottom: '0.25rem' }}>
                  {cert.consejero_nombre}
                </h4>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                  Hash: {cert.codigo_verificacion_hash}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Emitido: {new Date(cert.fecha_emision).toLocaleDateString('es-MX')}
                </span>
                <button
                  className="btn btn-gold btn-sm"
                  onClick={() => onViewSpecificCertificate(cert)}
                >
                  Ver Diploma 📜
                </button>
              </div>
            </div>
          ))}

          {certificados.length === 0 && (
            <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No se han emitido certificados aún. Los directivos que alcancen 5 asesorías podrán recibir su credencial oficial aquí.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
