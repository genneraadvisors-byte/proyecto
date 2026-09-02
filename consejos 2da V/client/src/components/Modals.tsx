import React, { useState } from 'react';
import { Junta, Consejero, AdvisorTier, Certificado } from '../types';

// ============================================================================
// 1. SCHEDULE MEETING MODAL
// ============================================================================
interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSchedule: (juntaData: Partial<Junta>) => Promise<void>;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({ isOpen, onClose, onSchedule }) => {
  const [titulo, setTitulo] = useState('');
  const [fecha, setFecha] = useState(new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 16));
  const [duracion, setDuracion] = useState(60);
  const [resumen, setResumen] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const meetCode = Math.random().toString(36).substring(2, 6) + '-' + Math.random().toString(36).substring(2, 6);
      await onSchedule({
        titulo: titulo || 'Sesión Extraordinaria de Consejo',
        fecha_programada: new Date(fecha).toISOString(),
        duracion_estimada_min: Number(duracion),
        enlace_google_meet: `https://meet.google.com/${meetCode}`,
        resumen_estrategico: resumen,
        estado: 'SCHEDULED'
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" id="modal-schedule-meeting">
      <div className="modal-content">
        <div className="modal-header">
          <h3 style={{ fontSize: '1.25rem' }}>📅 Agendar Sesión de Consejo</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Título de la Sesión</label>
            <input
              type="text"
              className="form-input"
              placeholder="Ej. 2ª Sesión Ordinaria: Revisión Presupuesto y Riesgos"
              value={titulo}
              onChange={e => setTitulo(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Fecha y Hora</label>
              <input
                type="datetime-local"
                className="form-input"
                value={fecha}
                onChange={e => setFecha(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Duración (min)</label>
              <input
                type="number"
                className="form-input"
                value={duracion}
                onChange={e => setDuracion(Number(e.target.value))}
                min={30}
                step={15}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Resumen de Agenda Estratégica</label>
            <textarea
              className="form-textarea"
              rows={3}
              placeholder="Puntos a deliberar en el orden del día..."
              value={resumen}
              onChange={e => setResumen(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-gold" disabled={loading}>
              {loading ? 'Agendando...' : 'Generar Enlace Meet & Agendar 📹'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ============================================================================
// 2. INVITE ADVISOR MODAL
// ============================================================================
interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInvite: (data: Partial<Consejero>) => Promise<void>;
  currentAdvisorsCount: number;
  maxAdvisorsLimit: number;
}

export const InviteModal: React.FC<InviteModalProps> = ({
  isOpen,
  onClose,
  onInvite,
  currentAdvisorsCount,
  maxAdvisorsLimit
}) => {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [headline, setHeadline] = useState('');
  const [modalidad, setModalidad] = useState<AdvisorTier>('PRO_BONO');
  const [tarifa, setTarifa] = useState('0');
  const [rol, setRol] = useState('Consejero Independiente - Estrategia');
  const [linkedin, setLinkedin] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const isLimitReached = currentAdvisorsCount >= maxAdvisorsLimit;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLimitReached) return;
    setLoading(true);
    try {
      await onInvite({
        nombre_completo: nombre,
        email,
        headline_puesto: headline || 'Directivo C-Suite',
        modalidad_mentoria: modalidad,
        tarifa_sesion: Number(tarifa) || 0,
        rol_en_consejo: rol,
        linkedin_profile_url: linkedin || 'https://linkedin.com'
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" id="modal-invite-advisor">
      <div className="modal-content">
        <div className="modal-header">
          <h3 style={{ fontSize: '1.25rem' }}>👔 Invitar Directivo C-Suite</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        {isLimitReached ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚠️</div>
            <h4 style={{ color: '#f87171', marginBottom: '0.5rem' }}>Límite de Consejeros Alcanzado</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Tu plan actual permite un máximo de {maxAdvisorsLimit} directivos activos. Actualiza tu plan a <strong>Crecimiento (3)</strong> o <strong>Consolidación (5)</strong> en el Tablero para invitar más miembros.
            </p>
            <button className="btn btn-gold" onClick={onClose}>Entendido</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Nombre Completo</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Ing. Mauricio Garza"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Correo Electrónico</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="directivo@empresa.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Rol en el Consejo</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ej. Consejero Independiente - Finanzas"
                  value={rol}
                  onChange={e => setRol(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Trayectoria Ejecutiva / Headline</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Ex-Vicepresidente Comercial | Mentor en Escalamiento"
                value={headline}
                onChange={e => setHeadline(e.target.value)}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Modalidad de Acompañamiento</label>
                <select
                  className="form-select"
                  value={modalidad}
                  onChange={e => setModalidad(e.target.value as AdvisorTier)}
                >
                  <option value="PRO_BONO">🤝 Pro-Bono (Voluntario / $0)</option>
                  <option value="PAID_MENTOR">💼 Mentoría Remunerada</option>
                </select>
              </div>

              {modalidad === 'PAID_MENTOR' && (
                <div className="form-group">
                  <label className="form-label">Tarifa por Sesión ($ MXN)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={tarifa}
                    onChange={e => setTarifa(e.target.value)}
                    min={0}
                  />
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">URL de Perfil en LinkedIn</label>
              <input
                type="url"
                className="form-input"
                placeholder="https://linkedin.com/in/usuario"
                value={linkedin}
                onChange={e => setLinkedin(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
              <button type="button" className="btn btn-outline" onClick={onClose}>Cancelar</button>
              <button type="submit" className="btn btn-gold" disabled={loading}>
                {loading ? 'Generando Token...' : 'Incorporar Directivo al Consejo 🚀'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 3. CERTIFICATE MODAL
// ============================================================================
interface CertificateModalProps {
  certificate: Certificado | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  if (!certificate) return null;

  return (
    <div className="modal-overlay" id="modal-csuite-certificate">
      <div className="modal-content" style={{ maxWidth: '680px' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.5rem' }}>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        {/* Certificate Paper */}
        <div className="certificate-paper">
          <div className="certificate-seal">
            <svg viewBox="0 0 24 24">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
            </svg>
          </div>

          <div style={{ letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.75rem', color: 'var(--gold-400)', marginBottom: '0.5rem', fontWeight: 700 }}>
            CERTIFICACIÓN CRIPTOGRÁFICA DE GOBIERNO CORPORATIVO
          </div>

          <h2 style={{ fontSize: '1.85rem', marginBottom: '0.75rem', color: '#fff' }}>
            CONSEJOS DINÁMICOS
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Se extiende el presente reconocimiento oficial de alta dirección a:
          </p>

          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--gold-300)', fontFamily: 'var(--font-display)', marginBottom: '1rem', borderBottom: '1px solid var(--border-gold)', display: 'inline-block', paddingBottom: '0.35rem' }}>
            {certificate.consejero_nombre}
          </div>

          <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', maxWidth: '500px', margin: '0 auto 1.5rem auto', lineHeight: 1.5 }}>
            Por su invaluable contribución estratégica, liderazgo colegiado y cumplimiento ejemplar del hito de:
            <br />
            <strong style={{ color: 'var(--gold-400)' }}>{certificate.hitos_alcanzados}</strong>
          </p>

          {/* Cryptographic hash and folio */}
          <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 1rem', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textAlign: 'left', marginBottom: '1.5rem' }}>
            <div><strong>FOLIO OFICIAL:</strong> {certificate.folio_credencial}</div>
            <div style={{ wordBreak: 'break-all' }}><strong>FIRMA CRIPTOGRÁFICA:</strong> {certificate.codigo_verificacion_hash}</div>
            <div><strong>FECHA DE EMISIÓN:</strong> {new Date(certificate.fecha_emision).toLocaleDateString('es-MX', { dateStyle: 'long' })}</div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <button className="btn btn-gold btn-sm" onClick={() => window.print()}>
              🖨️ Imprimir / Guardar Certificado
            </button>
            <button className="btn btn-outline btn-sm" onClick={onClose}>
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
