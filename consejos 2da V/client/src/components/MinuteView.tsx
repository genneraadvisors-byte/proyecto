import React from 'react';
import { Junta, Empresa } from '../types';

interface MinuteViewProps {
  junta: Junta | null;
  empresa: Empresa | null;
  onBack: () => void;
}

export const MinuteView: React.FC<MinuteViewProps> = ({ junta, empresa, onBack }) => {
  const handlePrint = () => {
    window.print();
  };

  const companyName = empresa?.nombre_comercial || "Gennera Advisory & Tech S.A.P.I.";
  const legalName = empresa?.razon_social || "Gennera Soluciones Empresariales S.A.P.I. de C.V.";
  const rfc = empresa?.rfc_o_tax_id || "GSE210901ABC";
  const meetingDate = junta?.fecha_programada 
    ? new Date(junta.fecha_programada).toLocaleDateString('es-MX', { dateStyle: 'full' })
    : new Date().toLocaleDateString('es-MX', { dateStyle: 'full' });

  return (
    <div className="minute-view-wrapper" id="view-minute-view">
      {/* Top Action Bar (No print) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }} className="no-print">
        <button className="btn btn-outline btn-sm" onClick={onBack} id="btn-back-from-minute">
          ← Volver al Tablero
        </button>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-gold" onClick={handlePrint} id="btn-print-minute-pdf">
            🖨️ Imprimir / Guardar como PDF
          </button>
        </div>
      </div>

      {/* Formal Paper Container */}
      <div className="minute-paper">
        {/* Header with Seal */}
        <div style={{ textAlign: 'center', borderBottom: '2px double rgba(255,255,255,0.15)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-400)', fontWeight: 700, marginBottom: '0.35rem' }}>
            CÓDIGO DE MEJORES PRÁCTICAS CORPORATIVAS CCE / OECD
          </div>
          <h1 style={{ fontSize: '1.75rem', textTransform: 'uppercase', letterSpacing: '0.02em', marginBottom: '0.5rem' }}>
            Acta de Sesión de Consejo de Administración
          </h1>
          <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-main)' }}>
            {legalName}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Sociedad: <strong>{companyName}</strong> &bull; RFC: <strong>{rfc}</strong>
          </div>
        </div>

        {/* Meeting Metadata */}
        <div style={{ background: 'rgba(15, 23, 42, 0.4)', borderRadius: 'var(--radius-sm)', padding: '1rem 1.5rem', marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.85rem' }}>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block' }}>Fecha de Celebración:</span>
            <strong>{meetingDate}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block' }}>Modalidad:</span>
            <strong>Remota certificada vía Google Meet</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)', display: 'block' }}>Quórum Legal:</span>
            <strong style={{ color: '#34d399' }}>100% de Asistencia Declarada</strong>
          </div>
        </div>

        {/* Content Body */}
        <div style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--text-primary)' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--gold-400)', marginBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.3rem' }}>
            I. INSTALACIÓN Y VERIFICACIÓN DE QUÓRUM
          </h3>
          <p style={{ marginBottom: '1.5rem' }}>
            En la fecha señalada, se reunieron los miembros del Consejo de Administración y el Director General. El Secretario del Consejo constató la presencia de la totalidad de los consejeros designados, declarando formal y legalmente instalada la sesión con plena validez de los acuerdos que de ella emanen.
          </p>

          <h3 style={{ fontSize: '1.15rem', color: 'var(--gold-400)', marginBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.3rem' }}>
            II. ORDEN DEL DÍA
          </h3>
          <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
            <li>Revisión y aprobación del desempeño financiero y proyecciones de liquidez operativa.</li>
            <li>Evaluación de iniciativas de transformación digital y adopción de agentes autónomos de IA.</li>
            <li>Deliberación sobre políticas de control interno, riesgos y cumplimiento normativo.</li>
            <li>Asignación de compromisos específicos y fijación de fecha para la próxima sesión ordinaria.</li>
          </ol>

          <h3 style={{ fontSize: '1.15rem', color: 'var(--gold-400)', marginBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.3rem' }}>
            III. ACUERDOS Y RESOLUCIONES UNÁNIMES
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.02)', borderLeft: '3px solid var(--gold-500)', padding: '0.75rem 1rem' }}>
              <strong>ACUERDO ORD-01:</strong> Se aprueba por unanimidad la partida presupuestal destinada a infraestructura tecnológica, condicionada a auditoría quincenal por el Comité de Riesgos.
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', borderLeft: '3px solid var(--gold-500)', padding: '0.75rem 1rem' }}>
              <strong>ACUERDO ORD-02:</strong> Se ratifica el programa de gobernanza de datos y ciberseguridad con estricta observancia al Código de Mejores Prácticas Corporativas del CCE.
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', borderLeft: '3px solid var(--gold-500)', padding: '0.75rem 1rem' }}>
              <strong>ACUERDO ORD-03:</strong> Se comisiona a la Dirección de Finanzas para someter a revisión el modelo de sensibilidad de tesorería antes de la siguiente sesión.
            </div>
          </div>

          <h3 style={{ fontSize: '1.15rem', color: 'var(--gold-400)', marginBottom: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.3rem' }}>
            IV. SÍNTESIS DE LA TRANSCRIPCIÓN AUTOMATIZADA
          </h3>
          <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>
            {junta?.minuta_markdown 
              ? junta.minuta_markdown.replace(/#+/g, '').slice(0, 400) + '...'
              : 'El Consejo deliberó ampliamente con participación activa de los Consejeros Independientes, logrando consenso pleno en las directrices de crecimiento de la empresa.'}
          </p>

          {/* Signatures */}
          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
              Firmado digitalmente con validez protocolaria interna:
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem', textAlign: 'center' }}>
              <div>
                <div style={{ height: 45, borderBottom: '1px solid var(--text-muted)', marginBottom: '0.5rem' }}></div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Director General</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Presidente del Consejo</div>
              </div>

              <div>
                <div style={{ height: 45, borderBottom: '1px solid var(--text-muted)', marginBottom: '0.5rem' }}></div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Mtro. Alejandro Bañuelos</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Secretario del Consejo</div>
              </div>

              <div>
                <div style={{ height: 45, borderBottom: '1px solid var(--text-muted)', marginBottom: '0.5rem' }}></div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Lic. Roberto Garza Sada</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Consejero Independiente (Finanzas)</div>
              </div>

              <div>
                <div style={{ height: 45, borderBottom: '1px solid var(--text-muted)', marginBottom: '0.5rem' }}></div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Dra. Valeria Montesinos</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Consejera Independiente (Tecnología)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
