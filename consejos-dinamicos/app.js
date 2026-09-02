/**
 * CONSEJOS DINÁMICOS - CORE CLIENT & AGENT ORCHESTRATOR
 * Automated Corporate Governance for SMEs & High-Level Advisors
 */

// ============================================================================
// 1. DATA STORE INITIALIZATION (MOCK RELATIONAL SCHEMA WITH LOCALSTORAGE)
// ============================================================================
const DEFAULT_STORE = {
  empresa: {
    id: "e1a9c402-99cb-4d32-9b2f-8d2a58b901a1",
    nombre_comercial: "Gennera Advisory & Tech S.A.P.I.",
    razon_social: "Gennera Soluciones Empresariales S.A.P.I. de C.V.",
    rfc: "GSE210901ABC",
    industria: "Servicios Financieros & Consultoría",
    plan_activo: "GROWTH_3", // BASIC_1, GROWTH_3, ENTERPRISE_5
    max_consejeros: 3,
    email_contacto: "contacto@gennera.com"
  },
  consejeros: [
    {
      id: "c101",
      nombre_completo: "Lic. Roberto Garza Sada",
      email: "roberto.garza@directivos.mx",
      headline_puesto: "Ex-CFO Regional en Grupo Femsa | Consejero Patrimonial",
      modalidad_mentoria: "PRO_BONO",
      tarifa_sesion: 0,
      total_asesorias_completadas: 5,
      hitos_certificados_emitidos: 1,
      linkedin_url: "https://linkedin.com/in/roberto-garza-sada-mock"
    },
    {
      id: "c102",
      nombre_completo: "Dra. Valeria Montesinos",
      email: "valeria.montesinos@csuite.com",
      headline_puesto: "Socia Directora de Estrategia Digital | Tech Advisor",
      modalidad_mentoria: "PAID_MENTOR",
      tarifa_sesion: 850.00,
      total_asesorias_completadas: 4,
      hitos_certificados_emitidos: 0,
      linkedin_url: "https://linkedin.com/in/valeria-montesinos-mock"
    },
    {
      id: "c103",
      nombre_completo: "Mtro. Alejandro Bañuelos",
      email: "alejandro.b@governance.org",
      headline_puesto: "Especialista en Gobierno Corporativo CCE & OECD",
      modalidad_mentoria: "PRO_BONO",
      tarifa_sesion: 0,
      total_asesorias_completadas: 2,
      hitos_certificados_emitidos: 0,
      linkedin_url: "https://linkedin.com/in/alejandro-banuelos-mock"
    }
  ],
  juntas: [
    {
      id: "j-2026-01",
      titulo: "1ª Sesión Ordinaria de Consejo: Planeación Estratégica Q3-Q4",
      fecha_programada: "2026-08-15T10:00:00",
      duracion_estimada_min: 60,
      enlace_google_meet: "https://meet.google.com/dyn-cbrd-gva",
      estado: "COMPLETED",
      minuta_markdown: `## Minuta de Consejo de Administración\n\n**Empresa:** Gennera Advisory & Tech S.A.P.I.\n**Fecha:** 15 de Agosto de 2026\n**Quórum:** 100% de consejeros presentes.\n\n### Resoluciones Aprobadas:\n1. Se aprueba la diversificación de canales de adquisición de clientes.\n2. Se acuerda la implementación de un comité de riesgos cibernéticos.`,
      compromisos: [
        {
          id: "act-1",
          descripcion: "Diseño de protocolo de ciberseguridad para datos confidenciales",
          responsable_nombre: "Dra. Valeria Montesinos",
          responsable_email: "valeria.montesinos@csuite.com",
          fecha_limite: "2026-09-15",
          estatus: "IN_PROGRESS",
          impacto_estrategico: "ALTO"
        },
        {
          id: "act-2",
          descripcion: "Presentación del presupuesto anualizado de expansión comercial",
          responsable_nombre: "Lic. Roberto Garza Sada",
          responsable_email: "roberto.garza@directivos.mx",
          fecha_limite: "2026-09-05",
          estatus: "COMPLETED",
          impacto_estrategico: "ALTO"
        }
      ]
    }
  ],
  compromisos_globales: [
    {
      id: "act-1",
      junta_id: "j-2026-01",
      descripcion: "Diseño de protocolo de ciberseguridad para datos confidenciales",
      responsable_nombre: "Dra. Valeria Montesinos",
      responsable_email: "valeria.montesinos@csuite.com",
      fecha_limite: "2026-09-15",
      estatus: "IN_PROGRESS",
      impacto_estrategico: "ALTO"
    },
    {
      id: "act-2",
      junta_id: "j-2026-01",
      descripcion: "Presentación del presupuesto anualizado de expansión comercial",
      responsable_nombre: "Lic. Roberto Garza Sada",
      responsable_email: "roberto.garza@directivos.mx",
      fecha_limite: "2026-09-05",
      estatus: "COMPLETED",
      impacto_estrategico: "ALTO"
    },
    {
      id: "act-3",
      junta_id: "j-2026-01",
      descripcion: "Actualización de estatutos y políticas de conflicto de interés",
      responsable_nombre: "Mtro. Alejandro Bañuelos",
      responsable_email: "alejandro.b@governance.org",
      fecha_limite: "2026-09-30",
      estatus: "TODO",
      impacto_estrategico: "MEDIO"
    }
  ],
  certificaciones: [
    {
      id: "cert-1",
      consejero_id: "c101",
      consejero_nombre: "Lic. Roberto Garza Sada",
      hito_alcanzado: 5,
      certificate_id: "CD-CERT-2026-FEMSA77",
      fecha_emision: "2026-08-20",
      linkedin_post: "Orgulloso de haber completado 5 sesiones de asesoría de Gobierno Corporativo pro-bono impulsando el crecimiento sustentable de PYMEs con la metodología de #ConsejosDinamicos."
    }
  ]
};

class DataManager {
  static getStore() {
    const raw = localStorage.getItem("CONSEJOS_DINAMICOS_DATA");
    if (!raw) {
      localStorage.setItem("CONSEJOS_DINAMICOS_DATA", JSON.stringify(DEFAULT_STORE));
      return DEFAULT_STORE;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return DEFAULT_STORE;
    }
  }

  static saveStore(data) {
    localStorage.setItem("CONSEJOS_DINAMICOS_DATA", JSON.stringify(data));
  }

  static reset() {
    localStorage.setItem("CONSEJOS_DINAMICOS_DATA", JSON.stringify(DEFAULT_STORE));
  }
}

// ============================================================================
// 2. ORCHESTRATION & AGENT ENGINES
// ============================================================================

/**
 * 1. AGENTE RECLUTADOR (LinkedIn Agent)
 */
class ReclutadorAgent {
  static generateDynamicInvitation(consejero, plan) {
    const token = 'cd_inv_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now().toString(36);
    const link = `https://consejosdinamicos.io/invite/${token}?pyme=GenneraAdvisory&role=ConsejeroIndependiente`;
    
    const messageTemplate = `Estimado(a) ${consejero.nombre_completo},
Hemos identificado su destacada trayectoria como ${consejero.headline_puesto}. 
A través de la plataforma Consejos Dinámicos, nos complace extenderle una invitación formal para integrarse al Consejo Consultivo de Gennera Advisory & Tech (Plan: ${plan}).

Usted podrá participar bajo la modalidad ${consejero.modalidad_mentoria === 'PRO_BONO' ? 'Pro-Bono (con acumulación de créditos e insignias de Liderazgo Social)' : 'Mentoría Remunerada'}.

Enlace de confirmación directa:
${link}`;

    return { token, link, messageTemplate };
  }

  static checkAndTriggerMilestoneCertificate(consejeroId) {
    const store = DataManager.getStore();
    const consejero = store.consejeros.find(c => c.id === consejeroId);
    if (!consejero) return null;

    if (consejero.total_asesorias_completadas >= 5 && consejero.hitos_certificados_emitidos === 0) {
      consejero.hitos_certificados_emitidos = 1;
      const certId = `CD-CERT-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      const newCert = {
        id: 'cert-' + Date.now(),
        consejero_id: consejero.id,
        consejero_nombre: consejero.nombre_completo,
        hito_alcanzado: 5,
        certificate_id: certId,
        fecha_emision: new Date().toISOString().split('T')[0],
        linkedin_post: `🏆 Me complace compartir que he alcanzado el hito de 5 asesorías estratégicas de Gobierno Corporativo Pro-Bono impulsando la profesionalización de PYMEs a través de @ConsejosDinámicos. #GobiernoCorporativo #LiderazgoDirectivo #ConsejosDinamicos`
      };
      store.certificaciones.unshift(newCert);
      DataManager.saveStore(store);
      return newCert;
    }
    return null;
  }
}

/**
 * 2. AGENTE SECRETARIO (Minute & Corporate Governance Agent)
 */
class SecretarioAgent {
  static processMeetingSession(meetingTitle, transcriptText) {
    // Procesa el diálogo y redacta minuta formal bajo mejores prácticas
    const agreements = [
      "Aprobación unánime del plan de diversificación de clientes y control presupuestal.",
      "Creación formal del Comité de Auditoría y Cumplimiento Normativo.",
      "Fijación de la siguiente sesión ordinaria para el próximo trimestre."
    ];

    const extractedCommitments = [
      {
        id: 'act-' + Math.random().toString(36).substring(2, 8),
        descripcion: "Auditoría interna de flujos de efectivo y revisión de líneas de crédito",
        responsable_nombre: "Lic. Roberto Garza Sada",
        responsable_email: "roberto.garza@directivos.mx",
        fecha_limite: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
        estatus: "TODO",
        impacto_estrategico: "ALTO"
      },
      {
        id: 'act-' + Math.random().toString(36).substring(2, 8),
        descripcion: "Elaboración de manual de Gobierno Corporativo y Código de Ética",
        responsable_nombre: "Mtro. Alejandro Bañuelos",
        responsable_email: "alejandro.b@governance.org",
        fecha_limite: new Date(Date.now() + 25 * 86400000).toISOString().split('T')[0],
        estatus: "TODO",
        impacto_estrategico: "MEDIO"
      },
      {
        id: 'act-' + Math.random().toString(36).substring(2, 8),
        descripcion: "Integración de KPI dashboard para monitoreo en tiempo real del C-Suite",
        responsable_nombre: "Dra. Valeria Montesinos",
        responsable_email: "valeria.montesinos@csuite.com",
        fecha_limite: new Date(Date.now() + 10 * 86400000).toISOString().split('T')[0],
        estatus: "IN_PROGRESS",
        impacto_estrategico: "ALTO"
      }
    ];

    return {
      meetingTitle,
      processedDate: new Date().toLocaleString(),
      agreements,
      extractedCommitments,
      strategicInsights: "El consejo destacó la necesidad de reducir la exposición al cliente mayoritario e institucionalizar la toma de decisiones financieras."
    };
  }
}

/**
 * 3. AGENTE AUDITOR (Dashboard & Action Governance Agent)
 */
class AuditorAgent {
  static syncCommitmentsToDatabase(juntaId, commitmentsList) {
    const store = DataManager.getStore();
    commitmentsList.forEach(item => {
      item.junta_id = juntaId;
      store.compromisos_globales.unshift(item);
    });

    // Actualizar contadores de asesorías de los consejeros participantes
    store.consejeros.forEach(c => {
      c.total_asesorias_completadas += 1;
    });

    DataManager.saveStore(store);
    return store.compromisos_globales;
  }

  static getGovernanceHealthMetrics() {
    const store = DataManager.getStore();
    const tasks = store.compromisos_globales || [];
    const total = tasks.length;
    const completed = tasks.filter(t => t.estatus === 'COMPLETED').length;
    const inProgress = tasks.filter(t => t.estatus === 'IN_PROGRESS').length;
    const todo = tasks.filter(t => t.estatus === 'TODO').length;
    const overdue = tasks.filter(t => t.estatus === 'OVERDUE').length;

    const complianceRate = total > 0 ? Math.round((completed / total) * 100) : 100;
    return { total, completed, inProgress, todo, overdue, complianceRate };
  }
}

// ============================================================================
// 3. UI CONTROLLERS & VIEW ROUTING
// ============================================================================

window.ConsejosApp = {
  currentView: 'landing',
  liveMeetingInterval: null,
  activeMeetingData: null,

  init() {
    this.bindEvents();
    this.renderMetrics();
    this.renderCommitmentsTable();
    this.renderAdvisors();
    this.renderMeetingsList();
    this.renderCertificates();
    this.updatePlanBadge();
  },

  navigate(viewId) {
    this.currentView = viewId;
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    const target = document.getElementById('view-' + viewId);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link, .sidebar-btn').forEach(el => {
      if (el.getAttribute('data-view') === viewId) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Refresh views if needed
    if (viewId === 'dashboard') {
      this.renderMetrics();
      this.renderCommitmentsTable();
      this.renderMeetingsList();
    } else if (viewId === 'advisors') {
      this.renderAdvisors();
      this.renderCertificates();
    }
  },

  bindEvents() {
    // Nav view triggers
    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const view = e.currentTarget.getAttribute('data-view');
        this.navigate(view);
      });
    });

    // Plan selector
    document.querySelectorAll('[data-select-plan]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const plan = e.currentTarget.getAttribute('data-select-plan');
        this.changePlan(plan);
      });
    });
  },

  updatePlanBadge() {
    const store = DataManager.getStore();
    const planMap = {
      BASIC_1: "Plan Básico (1 Consejero)",
      GROWTH_3: "Plan Crecimiento (3 Consejeros)",
      ENTERPRISE_5: "Plan Consolidación (5 Consejeros)"
    };
    const el = document.getElementById('sidebar-plan-label');
    if (el) el.textContent = planMap[store.empresa.plan_activo] || store.empresa.plan_activo;
  },

  changePlan(newPlan) {
    const store = DataManager.getStore();
    store.empresa.plan_activo = newPlan;
    store.empresa.max_consejeros = newPlan === 'BASIC_1' ? 1 : newPlan === 'GROWTH_3' ? 3 : 5;
    DataManager.saveStore(store);
    this.updatePlanBadge();
    this.navigate('dashboard');
    this.showToast(`Plan actualizado a: ${newPlan} (${store.empresa.max_consejeros} Consejeros máx.)`, 'success');
  },

  renderMetrics() {
    const metrics = AuditorAgent.getGovernanceHealthMetrics();
    const store = DataManager.getStore();

    const elCompliance = document.getElementById('metric-compliance');
    const elCompleted = document.getElementById('metric-completed');
    const elPending = document.getElementById('metric-pending');
    const elAdvisors = document.getElementById('metric-advisors');

    if (elCompliance) elCompliance.textContent = `${metrics.complianceRate}%`;
    if (elCompleted) elCompleted.textContent = `${metrics.completed}`;
    if (elPending) elPending.textContent = `${metrics.inProgress + metrics.todo}`;
    if (elAdvisors) elAdvisors.textContent = `${store.consejeros.length} / ${store.empresa.max_consejeros}`;
  },

  renderCommitmentsTable() {
    const store = DataManager.getStore();
    const tbody = document.getElementById('commitments-table-body');
    if (!tbody) return;

    tbody.innerHTML = '';
    if (store.compromisos_globales.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-dim);">No hay compromisos registrados aún.</td></tr>`;
      return;
    }

    store.compromisos_globales.forEach((item, index) => {
      const tr = document.createElement('tr');
      const statusBadges = {
        TODO: `<span class="badge badge-rose">Por Hacer</span>`,
        IN_PROGRESS: `<span class="badge badge-gold">En Proceso</span>`,
        COMPLETED: `<span class="badge badge-green">Completado</span>`,
        OVERDUE: `<span class="badge badge-rose">Vencido</span>`
      };

      const impactBadges = {
        ALTO: `<span class="badge badge-rose" style="font-size:0.7rem;">Alto</span>`,
        MEDIO: `<span class="badge badge-blue" style="font-size:0.7rem;">Medio</span>`,
        BAJO: `<span class="badge badge-green" style="font-size:0.7rem;">Bajo</span>`
      };

      tr.innerHTML = `
        <td>
          <div style="font-weight:600;">${item.descripcion}</div>
          <div style="font-size:0.75rem; color:var(--text-dim); margin-top:3px;">ID: ${item.id}</div>
        </td>
        <td>
          <div style="font-weight:600; color:#93c5fd;">${item.responsable_nombre}</div>
          <div style="font-size:0.75rem; color:var(--text-dim);">${item.responsable_email || ''}</div>
        </td>
        <td>${impactBadges[item.impacto_estrategico] || item.impacto_estrategico}</td>
        <td><code>${item.fecha_limite}</code></td>
        <td>
          <select class="form-select" style="padding:0.25rem 0.5rem; font-size:0.8rem;" onchange="ConsejosApp.updateTaskStatus('${item.id}', this.value)">
            <option value="TODO" ${item.estatus === 'TODO' ? 'selected' : ''}>Por Hacer</option>
            <option value="IN_PROGRESS" ${item.estatus === 'IN_PROGRESS' ? 'selected' : ''}>En Proceso</option>
            <option value="COMPLETED" ${item.estatus === 'COMPLETED' ? 'selected' : ''}>Completado</option>
            <option value="OVERDUE" ${item.estatus === 'OVERDUE' ? 'selected' : ''}>Vencido</option>
          </select>
        </td>
      `;
      tbody.appendChild(tr);
    });
  },

  updateTaskStatus(taskId, newStatus) {
    const store = DataManager.getStore();
    const task = store.compromisos_globales.find(t => t.id === taskId);
    if (task) {
      task.estatus = newStatus;
      DataManager.saveStore(store);
      this.renderMetrics();
      this.showToast(`Estado de tarea actualizado a: ${newStatus}`, 'success');
    }
  },

  renderMeetingsList() {
    const store = DataManager.getStore();
    const container = document.getElementById('meetings-cards-container');
    if (!container) return;

    container.innerHTML = '';
    store.juntas.forEach(j => {
      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.padding = '1.5rem';
      card.style.marginBottom = '1rem';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:0.75rem;">
          <div>
            <h4 style="font-size:1.1rem; margin-bottom:0.25rem;">${j.titulo}</h4>
            <div style="font-size:0.825rem; color:var(--text-muted);">
              📅 ${new Date(j.fecha_programada).toLocaleString()} | Duración: ${j.duracion_estimada_min} min
            </div>
          </div>
          <span class="badge ${j.estado === 'COMPLETED' ? 'badge-green' : 'badge-gold'}">${j.estado}</span>
        </div>
        <div style="display:flex; gap:0.75rem; align-items:center; flex-wrap:wrap; margin-top:1rem;">
          <a href="${j.enlace_google_meet}" target="_blank" class="btn btn-outline btn-sm">
            📹 Enlace Google Meet
          </a>
          ${j.estado === 'COMPLETED' ? `
            <button class="btn btn-gold btn-sm" onclick="ConsejosApp.viewMinute('${j.id}')">
              📄 Ver Minuta Ejecutiva & PDF
            </button>
          ` : `
            <button class="btn btn-primary btn-sm" onclick="ConsejosApp.startLiveMeeting('${j.id}')">
              ▶ Iniciar Sesión en Vivo
            </button>
          `}
        </div>
      `;
      container.appendChild(card);
    });
  },

  renderAdvisors() {
    const store = DataManager.getStore();
    const container = document.getElementById('advisors-grid-container');
    if (!container) return;

    container.innerHTML = '';
    store.consejeros.forEach(c => {
      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.padding = '1.75rem';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem;">
          <div class="avatar-bubble" style="width:48px; height:48px; font-size:1.2rem;">
            ${c.nombre_completo.charAt(0)}
          </div>
          <span class="badge ${c.modalidad_mentoria === 'PRO_BONO' ? 'badge-blue' : 'badge-gold'}">
            ${c.modalidad_mentoria === 'PRO_BONO' ? 'Pro-Bono' : '$' + c.tarifa_sesion + ' USD/sesión'}
          </span>
        </div>
        <h4 style="font-size:1.15rem; margin-bottom:0.25rem;">${c.nombre_completo}</h4>
        <p style="font-size:0.85rem; color:var(--text-muted); min-height:42px; margin-bottom:1rem;">
          ${c.headline_puesto}
        </p>
        <div style="background:rgba(255,255,255,0.03); padding:0.75rem; border-radius:var(--radius-sm); margin-bottom:1.25rem; font-size:0.825rem; display:flex; justify-content:space-between;">
          <span>Asesorías completadas:</span>
          <strong style="color:var(--gold-light);">${c.total_asesorias_completadas} sesiones</strong>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button class="btn btn-outline btn-sm" style="flex:1;" onclick="ConsejosApp.generateAdvisorInvite('${c.id}')">
            🔗 Enlace Dinámico
          </button>
          ${c.total_asesorias_completadas >= 5 ? `
            <button class="btn btn-gold btn-sm" onclick="ConsejosApp.viewAdvisorCertificate('${c.id}')">
              🏆 Certificado
            </button>
          ` : ''}
        </div>
      `;
      container.appendChild(card);
    });
  },

  renderCertificates() {
    const store = DataManager.getStore();
    const container = document.getElementById('certificates-list-container');
    if (!container) return;

    container.innerHTML = '';
    if (store.certificaciones.length === 0) {
      container.innerHTML = `<p style="color:var(--text-dim);">No hay certificados emitidos todavía. (Se emiten al llegar a 5 asesorías).</p>`;
      return;
    }

    store.certificaciones.forEach(cert => {
      const card = document.createElement('div');
      card.className = 'glass-panel gold-accent';
      card.style.padding = '1.5rem';
      card.style.marginBottom = '1rem';
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
          <div>
            <div class="badge badge-gold" style="margin-bottom:0.5rem;">🏆 Hito de ${cert.hito_alcanzado} Asesorías</div>
            <h4 style="font-size:1.15rem;">${cert.consejero_nombre}</h4>
            <div style="font-family:var(--font-mono); font-size:0.75rem; color:var(--text-dim);">Folio: ${cert.certificate_id} | Emitido: ${cert.fecha_emision}</div>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn btn-gold btn-sm" onclick="ConsejosApp.openCertificateModal('${cert.id}')">
              📜 Ver Diploma
            </button>
            <button class="btn btn-primary btn-sm" onclick="ConsejosApp.simulateLinkedInPost('${cert.id}')">
              Post en LinkedIn
            </button>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  },

  // ==========================================================================
  // WORKFLOW A: PROGRAMACIÓN Y NOTIFICACIÓN
  // ==========================================================================
  openScheduleModal() {
    document.getElementById('modal-schedule').classList.add('active');
  },

  closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
  },

  handleCreateMeeting(e) {
    e.preventDefault();
    const titulo = document.getElementById('meeting-title-input').value;
    const fecha = document.getElementById('meeting-date-input').value;
    const agendaText = document.getElementById('meeting-agenda-input').value;

    const meetCode = 'cd-' + Math.random().toString(36).substring(2, 6) + '-' + Math.random().toString(36).substring(2, 6);
    const meetUrl = `https://meet.google.com/${meetCode}`;

    const newMeeting = {
      id: 'j-' + Date.now(),
      titulo,
      fecha_programada: fecha,
      duracion_estimada_min: 60,
      enlace_google_meet: meetUrl,
      estado: "SCHEDULED",
      minuta_markdown: "",
      compromisos: []
    };

    const store = DataManager.getStore();
    store.juntas.unshift(newMeeting);
    DataManager.saveStore(store);

    this.closeModal('modal-schedule');
    this.renderMeetingsList();
    this.showToast(`¡Junta agendada con éxito! Enlace Google Meet generado: ${meetUrl}`, 'success');
  },

  // ==========================================================================
  // LIVE MEETING SIMULATION & WORKFLOW B (POST-JUNTA)
  // ==========================================================================
  startLiveMeeting(meetingId) {
    const store = DataManager.getStore();
    const meeting = store.juntas.find(j => j.id === meetingId);
    if (!meeting) return;

    this.activeMeetingData = meeting;
    this.navigate('live-meeting');

    const transcriptBox = document.getElementById('live-transcript-stream');
    if (transcriptBox) {
      transcriptBox.innerHTML = `
        <div class="transcript-bubble">
          <div class="speaker-label">🤖 Agente Secretario (AI)</div>
          <div>Sesión iniciada. Grabación activa y procesamiento de audio en tiempo real...</div>
        </div>
      `;
    }

    const dialogues = [
      { speaker: "Lic. Roberto Garza Sada", text: "Buenos días miembros del consejo. Iniciamos revisando el balance de resultados del último trimestre. Observamos una ligera presión en el margen operativo." },
      { speaker: "Dra. Valeria Montesinos", text: "Coincido con Roberto. Propongo acelerar la digitalización de la captación para disminuir costos de adquisición en un 25%." },
      { speaker: "Mtro. Alejandro Bañuelos", text: "Excelente. Formalicemos este acuerdo y asignemos a Roberto la auditoría financiera para la próxima semana y a Valeria el roadmap tecnológico." },
      { speaker: "Director General PYME", text: "De acuerdo con el consejo. Procedemos a votar y autorizar los compromisos asignados." }
    ];

    let step = 0;
    if (this.liveMeetingInterval) clearInterval(this.liveMeetingInterval);

    this.liveMeetingInterval = setInterval(() => {
      if (step < dialogues.length) {
        const item = dialogues[step];
        const bubble = document.createElement('div');
        bubble.className = 'transcript-bubble';
        bubble.innerHTML = `
          <div class="speaker-label">${item.speaker}</div>
          <div>${item.text}</div>
        `;
        transcriptBox.appendChild(bubble);
        transcriptBox.scrollTop = transcriptBox.scrollHeight;
        step++;
      }
    }, 2800);
  },

  finishMeetingAndTriggerFlowB() {
    if (this.liveMeetingInterval) clearInterval(this.liveMeetingInterval);
    if (!this.activeMeetingData) return;

    const store = DataManager.getStore();
    const meeting = store.juntas.find(j => j.id === this.activeMeetingData.id);

    this.showToast("Finalizando sesión... Disparando Agente Secretario (Extracción de minuta)", "info");

    setTimeout(() => {
      // 1. Agente Secretario procesa audio/transcripción
      const secretarialOutput = SecretarioAgent.processMeetingSession(meeting.titulo, "Transcripción sintetizada de Google Meet.");

      // 2. Agente Auditor sincroniza compromisos a la DB
      AuditorAgent.syncCommitmentsToDatabase(meeting.id, secretarialOutput.extractedCommitments);

      // 3. Actualizar estado de la junta
      meeting.estado = "COMPLETED";
      meeting.minuta_markdown = `## ACTA DE SESIÓN DE CONSEJO\n\n**Fecha:** ${secretarialOutput.processedDate}\n**Empresa:** ${store.empresa.nombre_comercial}\n\n### Acuerdos Aprobados:\n${secretarialOutput.agreements.map(a => '- ' + a).join('\n')}\n\n### Diagnóstico Estratégico:\n${secretarialOutput.strategicInsights}`;
      meeting.compromisos = secretarialOutput.extractedCommitments;

      // 4. Checar si algún consejero alcanza hito de 5 asesorías
      store.consejeros.forEach(c => {
        ReclutadorAgent.checkAndTriggerMilestoneCertificate(c.id);
      });

      DataManager.saveStore(store);

      this.showToast("¡Flujo B Completado! Minuta generada, tareas asignadas y métricas actualizadas.", "success");
      this.viewMinute(meeting.id);
    }, 1500);
  },

  // ==========================================================================
  // MINUTE VIEWER & PDF PRINT
  // ==========================================================================
  viewMinute(meetingId) {
    const store = DataManager.getStore();
    const meeting = store.juntas.find(j => j.id === meetingId) || store.juntas[0];
    if (!meeting) return;

    const container = document.getElementById('minute-content-render');
    if (!container) return;

    const commitmentsRows = (meeting.compromisos || []).map(c => `
      <tr>
        <td><strong>${c.descripcion}</strong></td>
        <td>${c.responsable_nombre}</td>
        <td>${c.fecha_limite}</td>
        <td><span class="badge ${c.impacto_estrategico === 'ALTO' ? 'badge-rose' : 'badge-blue'}">${c.impacto_estrategico}</span></td>
      </tr>
    `).join('');

    container.innerHTML = `
      <div class="minute-document">
        <div class="minute-header">
          <h2>Consejo de Administración</h2>
          <div style="font-family:var(--font-sans); font-size:0.9rem; color:#64748b; margin-top:5px;">
            ACTA FORMAL DE SESIÓN ORDINARIA
          </div>
        </div>

        <div class="minute-meta-grid">
          <div><strong>Sociedad:</strong> ${store.empresa.razon_social}</div>
          <div><strong>Fecha:</strong> ${new Date(meeting.fecha_programada).toLocaleDateString()}</div>
          <div><strong>Lugar / Canal:</strong> ${meeting.enlace_google_meet}</div>
          <div><strong>Plan:</strong> ${store.empresa.plan_activo} (${store.consejeros.length} Consejeros)</div>
        </div>

        <div class="minute-section-title">1. Quórum y Asistencia</div>
        <p>Se hace constar la presencia del Director General de la Sociedad y de los siguientes Consejeros Independientes:</p>
        <ul style="margin-left: 1.5rem; margin-top: 0.5rem; font-family: var(--font-sans);">
          ${store.consejeros.map(c => `<li><strong>${c.nombre_completo}</strong> (${c.headline_puesto})</li>`).join('')}
        </ul>

        <div class="minute-section-title">2. Orden del Día y Deliberaciones</div>
        <p>Habiendo quórum legal suficiente, se procedió a la revisión del diagnóstico de negocio, control de riesgos y crecimiento institucional.</p>

        <div class="minute-section-title">3. Resoluciones y Acuerdos Formales</div>
        <p>El Consejo de Administración, en uso de sus facultades de orientación estratégica, aprueba por unanimidad las siguientes resoluciones:</p>
        <ul style="margin-left: 1.5rem; margin-top: 0.5rem; font-family: var(--font-sans);">
          <li>Aprobación de la reestructuración operativa y diversificación de cartera de clientes.</li>
          <li>Implementación del sistema de seguimiento de auditoría continua asistido por IA.</li>
        </ul>

        <div class="minute-section-title">4. Matriz de Compromisos y Responsables (Agente Auditor)</div>
        <table class="minute-commitments-table">
          <thead>
            <tr>
              <th>Acción / Compromiso</th>
              <th>Responsable</th>
              <th>Vencimiento</th>
              <th>Impacto</th>
            </tr>
          </thead>
          <tbody>
            ${commitmentsRows || `<tr><td colspan="4">Sin compromisos adicionales registrados.</td></tr>`}
          </tbody>
        </table>

        <div class="minute-signatures">
          <div>
            _______________________________<br>
            <strong>Director General</strong><br>
            ${store.empresa.nombre_comercial}
          </div>
          <div>
            _______________________________<br>
            <strong>Secretario del Consejo (AI)</strong><br>
            Consejos Dinámicos Governance Suite
          </div>
        </div>
      </div>
    `;

    this.navigate('minute-view');
  },

  printMinutePDF() {
    window.print();
  },

  // ==========================================================================
  // ADVISOR INVITES & CERTIFICATES MODALS
  // ==========================================================================
  generateAdvisorInvite(consejeroId) {
    const store = DataManager.getStore();
    const consejero = store.consejeros.find(c => c.id === consejeroId);
    if (!consejero) return;

    const invite = ReclutadorAgent.generateDynamicInvitation(consejero, store.empresa.plan_activo);

    const modalBody = document.getElementById('modal-invite-content');
    if (modalBody) {
      modalBody.innerHTML = `
        <h3 style="font-size:1.3rem; margin-bottom:1rem;">Invitación Dinámica para ${consejero.nombre_completo}</h3>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.5rem;">
          Generada por el <strong>Agente Reclutador de LinkedIn</strong> para integración a Consejo de Administración.
        </p>
        <div class="form-group">
          <label class="form-label">Enlace único de confirmación:</label>
          <input type="text" class="form-input" value="${invite.link}" readonly>
        </div>
        <div class="form-group">
          <label class="form-label">Mensaje personalizado para LinkedIn InMail / Correo:</label>
          <textarea class="form-textarea" style="height:140px;" readonly>${invite.messageTemplate}</textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:0.75rem;">
          <button class="btn btn-outline" onclick="ConsejosApp.closeModal('modal-invite')">Cerrar</button>
          <button class="btn btn-gold" onclick="navigator.clipboard.writeText('${invite.link}'); ConsejosApp.showToast('¡Enlace copiado al portapapeles!', 'success');">
            Copiar Enlace
          </button>
        </div>
      `;
      document.getElementById('modal-invite').classList.add('active');
    }
  },

  openCertificateModal(certId) {
    const store = DataManager.getStore();
    const cert = store.certificaciones.find(c => c.id === certId) || store.certificaciones[0];
    if (!cert) return;

    const modalContent = document.getElementById('modal-certificate-content');
    if (modalContent) {
      modalContent.innerHTML = `
        <div class="certificate-preview">
          <div class="certificate-seal">
            <svg viewBox="0 0 24 24"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
          </div>
          <div class="certificate-title">Certificado de Liderazgo Corporativo</div>
          <div style="color:var(--text-muted); font-size:0.95rem;">Se otorga el presente reconocimiento de honor a:</div>
          <div class="certificate-recipient">${cert.consejero_nombre}</div>
          <p style="max-width:550px; margin:0 auto; font-size:0.95rem; color:#cbd5e1; line-height:1.6;">
            Por haber alcanzado el distinguido hito de <strong>${cert.hito_alcanzado} Asesorías Estratégicas Pro-Bono</strong>, contribuyendo de manera sobresaliente a la profesionalización y gobierno corporativo de la pequeña y mediana empresa.
          </p>
          <div class="certificate-hash">Folio de Verificación Digital: ${cert.certificate_id}</div>
        </div>
        <div style="margin-top:1.5rem; text-align:center;">
          <button class="btn btn-outline" onclick="ConsejosApp.closeModal('modal-certificate')">Cerrar</button>
        </div>
      `;
      document.getElementById('modal-certificate').classList.add('active');
    }
  },

  viewAdvisorCertificate(consejeroId) {
    const store = DataManager.getStore();
    const cert = store.certificaciones.find(c => c.consejero_id === consejeroId);
    if (cert) {
      this.openCertificateModal(cert.id);
    } else {
      this.showToast("Aún no cuenta con certificado emitido.", "info");
    }
  },

  simulateLinkedInPost(certId) {
    const store = DataManager.getStore();
    const cert = store.certificaciones.find(c => c.id === certId);
    if (!cert) return;

    this.showToast(`Conectando con LinkedIn API... Publicando insignia de reconocimiento para ${cert.consejero_nombre}`, 'info');
    setTimeout(() => {
      this.showToast(`¡Publicación realizada con éxito en el perfil de LinkedIn!`, 'success');
    }, 1400);
  },

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '25px';
    toast.style.right = '25px';
    toast.style.zIndex = '9999';
    toast.style.padding = '0.9rem 1.4rem';
    toast.style.borderRadius = '10px';
    toast.style.fontWeight = '600';
    toast.style.fontSize = '0.9rem';
    toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
    toast.style.display = 'flex';
    toast.style.alignItems = 'center';
    toast.style.gap = '0.6rem';
    toast.style.transition = 'all 0.3s ease';

    if (type === 'success') {
      toast.style.background = '#065f46';
      toast.style.color = '#a7f3d0';
      toast.style.border = '1px solid #10b981';
      toast.innerHTML = `✓ ${message}`;
    } else {
      toast.style.background = '#1e3a8a';
      toast.style.color = '#bfdbfe';
      toast.style.border = '1px solid #3b82f6';
      toast.innerHTML = `ℹ ${message}`;
    }

    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.ConsejosApp.init();
});
