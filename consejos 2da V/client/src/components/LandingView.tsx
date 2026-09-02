import React from 'react';
import { ViewType, PlanType } from '../types';

interface LandingViewProps {
  onNavigate: (view: ViewType) => void;
  onSelectPlan: (plan: PlanType) => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onNavigate, onSelectPlan }) => {
  return (
    <div className="landing-wrapper" id="view-landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="container" style={{ textAlign: 'center', padding: '3.5rem 1rem 4rem 1rem' }}>
          <div style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
            <span className="badge badge-gold" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>
              <span className="pulse-dot amber" style={{ marginRight: '0.5rem' }}></span>
              Ecosistema Multi-Agente de Gobierno Corporativo
            </span>
          </div>

          <h1 style={{ fontSize: '3rem', maxWidth: '900px', margin: '0 auto 1.5rem auto', lineHeight: 1.2 }}>
            Profesionaliza tu PYME con <span className="gradient-text">Consejos de Administración</span> Potenciados por IA
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', maxWidth: '780px', margin: '0 auto 2.5rem auto', lineHeight: 1.6 }}>
            Conecta a tu empresa con Altos Directivos C-Suite, automatiza el ciclo de vida de tus juntas en Google Meet, genera minutas ejecutivas con validez institucional y audita compromisos en tiempo real.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
            <button className="btn btn-gold btn-lg" onClick={() => onNavigate('dashboard')} id="hero-btn-dashboard">
              Explorar Tablero PYME 🏛️
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => onNavigate('advisors')} id="hero-btn-advisors">
              Portal para Altos Directivos 👔
            </button>
          </div>

          {/* Stats Bar */}
          <div className="stats-bar glass-panel" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', padding: '2rem', gap: '1.5rem' }}>
            <div className="stat-item">
              <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--gold-400)', lineHeight: 1 }}>+94%</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.4rem' }}>Cumplimiento de Acuerdos</div>
            </div>
            <div className="stat-item">
              <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: '#fff', lineHeight: 1 }}>3 min</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.4rem' }}>Generación de Minuta Formal</div>
            </div>
            <div className="stat-item">
              <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: '#93c5fd', lineHeight: 1 }}>1, 3 o 5</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.4rem' }}>Consejeros por Plan PYME</div>
            </div>
            <div className="stat-item">
              <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: '#34d399', lineHeight: 1 }}>100%</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.4rem' }}>Alineado a CCE / OECD</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 AI Agents Section */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="badge badge-blue" style={{ marginBottom: '0.75rem' }}>SISTEMA MULTI-AGENTE AUTÓNOMO</span>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>La Tríada de Inteligencia Artificial para tu Consejo</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto', fontSize: '1rem' }}>
              Tres agentes especializados que automatizan todo el ciclo de gobernanza antes, durante y después de cada sesión.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {/* Agent 1: Reclutador */}
            <div className="glass-panel" style={{ padding: '2.2rem', borderTop: '4px solid var(--gold-500)' }}>
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1rem' }}>
                💼
              </div>
              <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>Agente 1</span>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Agente Reclutador (LinkedIn)</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                Captación y asignación de directivos C-Suite, enlaces con tokens dinámicos y emisión de certificados criptográficos al cumplir 5 asesorías.
              </p>
              <ul style={{ listStyle: 'none', fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <li>✓ Match según industria y necesidades PYME</li>
                <li>✓ Gestión de esquemas Pro-Bono vs. Remunerados</li>
                <li>✓ Automatización de publicaciones en LinkedIn API</li>
              </ul>
            </div>

            {/* Agent 2: Secretario */}
            <div className="glass-panel" style={{ padding: '2.2rem', borderTop: '4px solid #3b82f6' }}>
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'rgba(59, 130, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1rem' }}>
                📜
              </div>
              <span className="badge badge-blue" style={{ marginBottom: '0.75rem' }}>Agente 2</span>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Agente Secretario (Google Meet)</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                Ingesta de audio y transcripción en tiempo real, redacción formal de actas con lineamientos CCE/OECD y generación de PDF imprimible con firmas.
              </p>
              <ul style={{ listStyle: 'none', fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <li>✓ Integración nativa con Google Meet</li>
                <li>✓ Estructuración protocolaria con quórum y acuerdos</li>
                <li>✓ Generación de Actas en PDF de alta fidelidad</li>
              </ul>
            </div>

            {/* Agent 3: Auditor */}
            <div className="glass-panel" style={{ padding: '2.2rem', borderTop: '4px solid #10b981' }}>
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1rem' }}>
                🛡️
              </div>
              <span className="badge badge-green" style={{ marginBottom: '0.75rem' }}>Agente 3</span>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Agente Auditor (Action Tracker)</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                Auditoría continua de compromisos, monitoreo de acuerdos, cálculo del semáforo de cumplimiento y alertas tempranas a 48h de vencimiento.
              </p>
              <ul style={{ listStyle: 'none', fontSize: '0.85rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <li>✓ Matriz de compromisos en tiempo real</li>
                <li>✓ Semáforo de riesgo y alertas a 48h</li>
                <li>✓ Cálculo de salud de Gobierno Corporativo</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section style={{ padding: '4rem 0', background: 'rgba(15, 23, 42, 0.4)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>PLANES DE GOBIERNO CORPORATIVO</span>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>Elige el Tamaño de tu Consejo Consultivo</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto', fontSize: '1rem' }}>
              Estructurado a la medida del estadio de crecimiento y complejidad de tu PYME.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {/* Plan 1 */}
            <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Plan Básico</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Ideal para PYMEs en fase inicial que buscan su primer consejero independiente.
                </p>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gold-400)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
                  1 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Consejero Independiente</span>
                </div>
                <ul style={{ listStyle: 'none', fontSize: '0.875rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  <li>✓ 1 Sesión de Consejo Bimestral</li>
                  <li>✓ Google Meet con Transcriptor IA</li>
                  <li>✓ Minutas Formales con Agente Secretario</li>
                  <li>✓ Tablero básico de acuerdos</li>
                  <li style={{ color: 'var(--text-muted)' }}>✗ Comité de Auditoría Especializado</li>
                </ul>
              </div>
              <button className="btn btn-outline" onClick={() => onSelectPlan('BASIC_1')}>
                Activar Plan Básico
              </button>
            </div>

            {/* Plan 3 - Featured */}
            <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '2px solid var(--gold-500)', position: 'relative', boxShadow: '0 0 35px rgba(245, 158, 11, 0.2)' }}>
              <div style={{ position: 'absolute', top: -14, right: 24, background: 'linear-gradient(135deg, #fbbf24, #d97706)', color: '#0f172a', fontWeight: 700, fontSize: '0.75rem', padding: '0.3rem 0.85rem', borderRadius: 'var(--radius-full)', textTransform: 'uppercase' }}>
                Recomendado
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Plan Crecimiento</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  El balance perfecto para PYMEs en expansión con necesidades multidisciplinarias.
                </p>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gold-400)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
                  3 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Consejeros C-Suite</span>
                </div>
                <ul style={{ listStyle: 'none', fontSize: '0.875rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  <li>✓ Sesiones Mensuales de Consejo</li>
                  <li>✓ 3 Consejeros (Finanzas, Legal y Estrategia)</li>
                  <li>✓ Tríada completa de Agentes de IA</li>
                  <li>✓ Auditoría Continua & Alertas 48h</li>
                  <li>✓ Certificación de Directivos Pro-Bono</li>
                </ul>
              </div>
              <button className="btn btn-gold" onClick={() => onSelectPlan('GROWTH_3')}>
                Seleccionar Plan Crecimiento ⭐
              </button>
            </div>

            {/* Plan 5 */}
            <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Plan Consolidación</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Para empresas medianas que requieren comités especializados de auditoría y riesgos.
                </p>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gold-400)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
                  5 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Consejeros de Élite</span>
                </div>
                <ul style={{ listStyle: 'none', fontSize: '0.875rem', color: 'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  <li>✓ Sesiones Mensuales + Extraordinarias</li>
                  <li>✓ 5 Consejeros Multidisciplinarios</li>
                  <li>✓ Comités de Prácticas Societarias y Riesgos</li>
                  <li>✓ Soporte Legal y Compliance OECD</li>
                  <li>✓ Integración total con ERP / API</li>
                </ul>
              </div>
              <button className="btn btn-outline" onClick={() => onSelectPlan('ENTERPRISE_5')}>
                Activar Plan Consolidación
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
