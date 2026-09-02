import {
  Empresa,
  Consejero,
  Junta,
  Compromiso,
  Certificado,
  DashboardStats,
  AuditReport
} from '../types';

const API_BASE = '/api';

// Fallback seed data if backend is offline
const LOCAL_STORAGE_KEY = 'CDV2_LOCAL_STORE';

const DEFAULT_STORE = {
  empresa: {
    id: "e1a9c402-99cb-4d32-9b2f-8d2a58b901a1",
    nombre_comercial: "Gennera Advisory & Tech S.A.P.I.",
    razon_social: "Gennera Soluciones Empresariales S.A.P.I. de C.V.",
    rfc_o_tax_id: "GSE210901ABC",
    industria: "Servicios Financieros & Consultoría",
    plan_activo: "GROWTH_3" as const,
    max_consejeros: 3,
    email_contacto: "contacto@gennera.com"
  },
  consejeros: [
    {
      id: "c101",
      nombre_completo: "Lic. Roberto Garza Sada",
      email: "roberto.garza@directivos.mx",
      headline_puesto: "Ex-CFO Regional en Grupo Femsa | Consejero Patrimonial",
      modalidad_mentoria: "PRO_BONO" as const,
      tarifa_sesion: 0,
      total_asesorias_completadas: 5,
      hitos_certificados_emitidos: 1,
      linkedin_profile_url: "https://linkedin.com/in/roberto-garza-sada",
      rol_en_consejo: "Consejero Independiente - Finanzas"
    },
    {
      id: "c102",
      nombre_completo: "Dra. Valeria Montesinos",
      email: "valeria.montesinos@csuite.com",
      headline_puesto: "Socia Directora de Estrategia Digital | Tech Advisor",
      modalidad_mentoria: "PAID_MENTOR" as const,
      tarifa_sesion: 850.00,
      total_asesorias_completadas: 4,
      hitos_certificados_emitidos: 0,
      linkedin_profile_url: "https://linkedin.com/in/valeria-montesinos",
      rol_en_consejo: "Consejera Independiente - Transformación Digital"
    },
    {
      id: "c103",
      nombre_completo: "Mtro. Alejandro Bañuelos",
      email: "alejandro.b@governance.org",
      headline_puesto: "Especialista en Gobierno Corporativo CCE & OECD",
      modalidad_mentoria: "PRO_BONO" as const,
      tarifa_sesion: 0,
      total_asesorias_completadas: 2,
      hitos_certificados_emitidos: 0,
      linkedin_profile_url: "https://linkedin.com/in/alejandro-banuelos",
      rol_en_consejo: "Secretario No Miembro / Auditor"
    }
  ],
  juntas: [
    {
      id: "j-2026-01",
      titulo: "1ª Sesión Ordinaria de Consejo: Planeación Estratégica Q3-Q4",
      fecha_programada: "2026-08-15T10:00:00Z",
      duracion_estimada_min: 60,
      enlace_google_meet: "https://meet.google.com/cdv-governance-demo",
      estado: "COMPLETED" as const,
      minuta_markdown: "# ACTA PROTOCOLARIA DE CONSEJO DE ADMINISTRACIÓN\n**Sociedad:** Gennera Soluciones Empresariales S.A.P.I. de C.V.\n**Fecha:** 15 de Agosto de 2026\n**Asistencia:** Lic. Roberto Garza, Dra. Valeria Montesinos, Mtro. Alejandro Bañuelos.\n\n### ACUERDOS PRINCIPALES:\n1. Aprobación unánime del presupuesto de transformación de infraestructura cloud.\n2. Implementación de matriz de riesgos para auditoría de cumplimiento semestral.\n3. Ratificación de comités de gobernanza conforme a lineamientos CCE.",
      resumen_estrategico: "Revisión trimestral de metas de liquidez, expansión comercial e implementación de agentes IA."
    },
    {
      id: "j-2026-02",
      titulo: "2ª Sesión Extraordinaria: Aprobación de Plan de Expansión y Fondos",
      fecha_programada: "2026-09-18T16:00:00Z",
      duracion_estimada_min: 75,
      enlace_google_meet: "https://meet.google.com/meet-exp-2026",
      estado: "SCHEDULED" as const,
      minuta_markdown: null,
      resumen_estrategico: "Evaluación de propuesta de ronda de capital semilla y apertura de nueva línea de consultoría automatizada."
    }
  ],
  compromisos: [
    {
      id: "act-01",
      junta_id: "j-2026-01",
      descripcion: "Entregar modelo de proyección de flujo de caja Q4 auditado",
      impacto_estrategico: "ALTO" as const,
      responsable_nombre: "Lic. Roberto Garza Sada",
      responsable_email: "roberto.garza@directivos.mx",
      fecha_limite: "2026-09-10",
      estatus: "IN_PROGRESS" as const,
      evidencia_resolucion: "Se preparó el modelo preliminar en Excel con sensibilidad a tasa de interés."
    },
    {
      id: "act-02",
      junta_id: "j-2026-01",
      descripcion: "Seleccionar proveedor de ciberseguridad e infraestructura SOC",
      impacto_estrategico: "ALTO" as const,
      responsable_nombre: "Dra. Valeria Montesinos",
      responsable_email: "valeria.montesinos@csuite.com",
      fecha_limite: "2026-09-05",
      estatus: "TODO" as const,
      evidencia_resolucion: null
    },
    {
      id: "act-03",
      junta_id: "j-2026-01",
      descripcion: "Redactar estatuto del Comité de Ética y Cumplimiento Normativo",
      impacto_estrategico: "MEDIO" as const,
      responsable_nombre: "Mtro. Alejandro Bañuelos",
      responsable_email: "alejandro.b@governance.org",
      fecha_limite: "2026-08-30",
      estatus: "COMPLETED" as const,
      evidencia_resolucion: "Documento de estatuto firmado y anexado al acta protocolaria."
    },
    {
      id: "act-04",
      junta_id: "j-2026-01",
      descripcion: "Renovación de póliza de Directores y Oficiales (D&O)",
      impacto_estrategico: "MEDIO" as const,
      responsable_nombre: "Dirección Jurídica",
      responsable_email: "juridico@gennera.com",
      fecha_limite: "2026-08-25",
      estatus: "OVERDUE" as const,
      evidencia_resolucion: null
    }
  ],
  certificados: [
    {
      id: "cert-001",
      consejero_id: "c101",
      consejero_nombre: "Lic. Roberto Garza Sada",
      folio_credencial: "CDV-CERT-2026-F0891A",
      codigo_verificacion_hash: "0x89f2e34b12c8a994ef03d7c5b6108e4a991823bc",
      hitos_alcanzados: "5 Asesorías Estratégicas C-Suite Completadas",
      fecha_emision: "2026-08-20T14:30:00Z",
      estado: "VALID" as const
    }
  ]
};

function getLocalStore() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Error reading from localStorage', e);
  }
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_STORE));
  return JSON.parse(JSON.stringify(DEFAULT_STORE));
}

function saveLocalStore(data: typeof DEFAULT_STORE) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving to localStorage', e);
  }
}

// Request helper with automatic fallback
async function request<T>(endpoint: string, options?: RequestInit): Promise<{ success: boolean; data: T; isOnline: boolean }> {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
    if (res.ok) {
      const json = await res.json();
      return { success: true, data: json.data !== undefined ? json.data : json, isOnline: true };
    }
  } catch (err) {
    // Backend unreachable, silent fallback
  }
  return { success: false, data: null as unknown as T, isOnline: false };
}

export const api = {
  // Check Health
  async checkHealth(): Promise<{ online: boolean; message: string }> {
    try {
      const res = await fetch(`${API_BASE}/health`, { signal: AbortSignal.timeout(1500) });
      if (res.ok) {
        return { online: true, message: 'Backend Conectado (Express & SQLite)' };
      }
    } catch {
      // offline
    }
    return { online: false, message: 'Modo Local Autónomo (Caché)' };
  },

  // Empresa & Stats
  async getStats(): Promise<DashboardStats> {
    const remote = await request<DashboardStats>('/stats');
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    const completados = store.compromisos.filter((c: Compromiso) => c.estatus === 'COMPLETED').length;
    const totalCompromisos = store.compromisos.length;
    const indiceCumplimiento = totalCompromisos > 0 ? Math.round((completados / totalCompromisos) * 100) : 100;

    return {
      empresa: store.empresa,
      total_consejeros: store.consejeros.length,
      max_consejeros: store.empresa.max_consejeros,
      consejeros_pro_bono: store.consejeros.filter((c: Consejero) => c.modalidad_mentoria === 'PRO_BONO').length,
      consejeros_remunerados: store.consejeros.filter((c: Consejero) => c.modalidad_mentoria === 'PAID_MENTOR').length,
      total_juntas: store.juntas.length,
      juntas_completadas: store.juntas.filter((j: Junta) => j.estado === 'COMPLETED').length,
      indice_cumplimiento: indiceCumplimiento,
      compromisos_resumen: {
        total: totalCompromisos,
        porHacer: store.compromisos.filter((c: Compromiso) => c.estatus === 'TODO').length,
        enProceso: store.compromisos.filter((c: Compromiso) => c.estatus === 'IN_PROGRESS').length,
        completados,
        vencidos: store.compromisos.filter((c: Compromiso) => c.estatus === 'OVERDUE').length
      }
    };
  },

  async updateEmpresa(updates: Partial<Empresa>): Promise<Empresa> {
    const remote = await request<Empresa>('/empresa', {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    store.empresa = { ...store.empresa, ...updates };
    if (updates.plan_activo) {
      const planLimits = { 'BASIC_1': 1, 'GROWTH_3': 3, 'ENTERPRISE_5': 5 };
      store.empresa.max_consejeros = planLimits[updates.plan_activo] || 3;
    }
    saveLocalStore(store);
    return store.empresa;
  },

  // Consejeros
  async getConsejeros(): Promise<Consejero[]> {
    const remote = await request<Consejero[]>('/consejeros');
    if (remote.isOnline && remote.data) return remote.data;
    return getLocalStore().consejeros;
  },

  async addConsejero(data: Partial<Consejero>): Promise<Consejero> {
    const remote = await request<Consejero>('/consejeros', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    const nuevo: Consejero = {
      id: 'c' + Date.now().toString(36),
      nombre_completo: data.nombre_completo || 'Directivo C-Suite',
      email: data.email || 'consejero@empresa.com',
      headline_puesto: data.headline_puesto || 'Consejero Independiente',
      modalidad_mentoria: data.modalidad_mentoria || 'PRO_BONO',
      tarifa_sesion: Number(data.tarifa_sesion) || 0,
      total_asesorias_completadas: Number(data.total_asesorias_completadas) || 0,
      hitos_certificados_emitidos: 0,
      linkedin_profile_url: data.linkedin_profile_url || '',
      rol_en_consejo: data.rol_en_consejo || 'Consejero Independiente'
    };
    store.consejeros.push(nuevo);
    saveLocalStore(store);
    return nuevo;
  },

  async updateConsejero(id: string, updates: Partial<Consejero>): Promise<Consejero> {
    const remote = await request<Consejero>(`/consejeros/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    const idx = store.consejeros.findIndex((c: Consejero) => c.id === id);
    if (idx !== -1) {
      store.consejeros[idx] = { ...store.consejeros[idx], ...updates };
      saveLocalStore(store);
      return store.consejeros[idx];
    }
    throw new Error('Consejero no encontrado');
  },

  async deleteConsejero(id: string): Promise<boolean> {
    const remote = await request(`/consejeros/${id}`, { method: 'DELETE' });
    if (remote.isOnline) return true;

    const store = getLocalStore();
    store.consejeros = store.consejeros.filter((c: Consejero) => c.id !== id);
    saveLocalStore(store);
    return true;
  },

  // Juntas
  async getJuntas(): Promise<Junta[]> {
    const remote = await request<Junta[]>('/juntas');
    if (remote.isOnline && remote.data) return remote.data;
    return getLocalStore().juntas;
  },

  async addJunta(data: Partial<Junta>): Promise<Junta> {
    const remote = await request<Junta>('/juntas', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    const nueva: Junta = {
      id: 'j-' + Date.now(),
      titulo: data.titulo || 'Sesión de Consejo de Administración',
      fecha_programada: data.fecha_programada || new Date().toISOString(),
      duracion_estimada_min: Number(data.duracion_estimada_min) || 60,
      enlace_google_meet: data.enlace_google_meet || 'https://meet.google.com/cdv-' + Math.random().toString(36).substring(2, 7),
      estado: data.estado || 'SCHEDULED',
      minuta_markdown: data.minuta_markdown || null,
      resumen_estrategico: data.resumen_estrategico || ''
    };
    store.juntas.unshift(nueva);
    saveLocalStore(store);
    return nueva;
  },

  async updateJunta(id: string, updates: Partial<Junta>): Promise<Junta> {
    const remote = await request<Junta>(`/juntas/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    const idx = store.juntas.findIndex((j: Junta) => j.id === id);
    if (idx !== -1) {
      store.juntas[idx] = { ...store.juntas[idx], ...updates };
      saveLocalStore(store);
      return store.juntas[idx];
    }
    throw new Error('Junta no encontrada');
  },

  // Compromisos
  async getCompromisos(): Promise<Compromiso[]> {
    const remote = await request<Compromiso[]>('/compromisos');
    if (remote.isOnline && remote.data) return remote.data;
    return getLocalStore().compromisos;
  },

  async addCompromiso(data: Partial<Compromiso>): Promise<Compromiso> {
    const remote = await request<Compromiso>('/compromisos', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    const nuevo: Compromiso = {
      id: 'act-' + Date.now().toString(36),
      junta_id: data.junta_id || (store.juntas[0] ? store.juntas[0].id : null),
      descripcion: data.descripcion || 'Acuerdo de Consejo',
      impacto_estrategico: data.impacto_estrategico || 'MEDIO',
      responsable_nombre: data.responsable_nombre || 'Director General',
      responsable_email: data.responsable_email || '',
      fecha_limite: data.fecha_limite || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      estatus: data.estatus || 'TODO',
      evidencia_resolucion: data.evidencia_resolucion || null
    };
    store.compromisos.push(nuevo);
    saveLocalStore(store);
    return nuevo;
  },

  async updateCompromiso(id: string, updates: Partial<Compromiso>): Promise<Compromiso> {
    const remote = await request<Compromiso>(`/compromisos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    const idx = store.compromisos.findIndex((c: Compromiso) => c.id === id);
    if (idx !== -1) {
      store.compromisos[idx] = { ...store.compromisos[idx], ...updates };
      saveLocalStore(store);
      return store.compromisos[idx];
    }
    throw new Error('Compromiso no encontrado');
  },

  async deleteCompromiso(id: string): Promise<boolean> {
    const remote = await request(`/compromisos/${id}`, { method: 'DELETE' });
    if (remote.isOnline) return true;

    const store = getLocalStore();
    store.compromisos = store.compromisos.filter((c: Compromiso) => c.id !== id);
    saveLocalStore(store);
    return true;
  },

  // Certificados
  async getCertificados(): Promise<Certificado[]> {
    const remote = await request<Certificado[]>('/certificados');
    if (remote.isOnline && remote.data) return remote.data;
    return getLocalStore().certificados;
  },

  async emitirCertificado(consejeroId: string): Promise<Certificado> {
    const remote = await request<Certificado>('/certificados/emitir', {
      method: 'POST',
      body: JSON.stringify({ consejeroId })
    });
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    const consejero = store.consejeros.find((c: Consejero) => c.id === consejeroId);
    if (!consejero) throw new Error('Consejero no encontrado');

    const folio = 'CDV-CERT-' + new Date().getFullYear() + '-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const hash = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

    const cert: Certificado = {
      id: 'cert-' + Date.now(),
      consejero_id: consejeroId,
      consejero_nombre: consejero.nombre_completo,
      folio_credencial: folio,
      codigo_verificacion_hash: hash,
      hitos_alcanzados: `${consejero.total_asesorias_completadas} Asesorías Estratégicas C-Suite Completadas`,
      fecha_emision: new Date().toISOString(),
      estado: 'VALID'
    };

    store.certificados.push(cert);
    consejero.hitos_certificados_emitidos = (consejero.hitos_certificados_emitidos || 0) + 1;
    saveLocalStore(store);
    return cert;
  },

  // Agentes
  async callRecruiterAgent(nombre: string, especialidad: string) {
    const remote = await request<{
      invitationToken: string;
      inviteUrl: string;
      suggestedPostCopy: string;
    }>('/agents/recruiter/invite', {
      method: 'POST',
      body: JSON.stringify({ nombre, especialidad })
    });
    if (remote.isOnline && remote.data) return remote.data;

    const token = 'tok_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
    return {
      invitationToken: token,
      inviteUrl: `https://consejosdinamicos.io/join?token=${token}&ref=gennera`,
      suggestedPostCopy: `🏛️ ¡Orgullo de Gobierno Corporativo!\n\nEn nombre de Gennera Advisory & Tech S.A.P.I., invitamos formalmente a ${nombre || 'un destacado Directivo'} a integrarse a nuestro Consejo de Administración en calidad de Consejero Independiente (${especialidad || 'Estrategia Empresarial'}).\n\nBajo el marco de mejores prácticas CCE y OECD, fortalecemos nuestras decisiones de alta dirección.\n\n#GobiernoCorporativo #CSuite #BoardOfDirectors #PYMEs #Liderazgo`
    };
  },

  async callSecretaryAgent(juntaId: string, transcriptText: string) {
    const remote = await request<{
      minuta: string;
      extractedActions: Array<{ descripcion: string; impacto: string; responsable: string; dias: number }>;
    }>('/agents/secretary/generate-minute', {
      method: 'POST',
      body: JSON.stringify({ juntaId, transcriptText })
    });
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    const junta = store.juntas.find((j: Junta) => j.id === juntaId);
    const dateStr = junta ? new Date(junta.fecha_programada).toLocaleDateString('es-MX', { dateStyle: 'full' }) : new Date().toLocaleDateString('es-MX', { dateStyle: 'full' });

    const minuta = `# ACTA PROTOCOLARIA DE CONSEJO DE ADMINISTRACIÓN
**Sociedad:** ${store.empresa.nombre_comercial}
**Fecha:** ${dateStr}
**Modalidad:** Sesión Google Meet asistida por Agente Secretario IA
**Quórum:** Declarado legalmente instalado con el 100% de consejeros convocados.

### I. ORDEN DEL DÍA
1. Revisión de cumplimiento de acuerdos de la sesión anterior.
2. Estado financiero, flujo de caja y rentabilidad trimestral.
3. Adopción de marcos de ciberseguridad y buenas prácticas OECD.

### II. ACUERDOS Y RESOLUCIONES UNÁNIMES
1. **Acuerdo ORD-2026-01:** Autorización del plan de inversión estratégica y digitalización.
2. **Acuerdo ORD-2026-02:** Convocatoria a auditoría de compromisos cada 15 días con semáforo de riesgo.

### III. SÍNTESIS DE LA DELIBERACIÓN
${transcriptText || 'El Consejo deliberó ampliamente sobre los retos de escalabilidad de la empresa y la pertinencia de mantener estricto apego al Gobierno Corporativo.'}

---
*Firmado digitalmente conforme a los lineamientos del Código de Mejores Prácticas CCE / OECD.*`;

    if (junta) {
      junta.minuta_markdown = minuta;
      junta.estado = 'COMPLETED';
      saveLocalStore(store);
    }

    return {
      minuta,
      extractedActions: [
        {
          descripcion: "Validar modelo de rentabilidad unitaria por línea de producto",
          impacto: "ALTO",
          responsable: "Lic. Roberto Garza Sada",
          dias: 10
        },
        {
          descripcion: "Finalizar diagnóstico de cumplimiento regulatorio y ciberseguridad",
          impacto: "MEDIO",
          responsable: "Dra. Valeria Montesinos",
          dias: 14
        }
      ]
    };
  },

  async callAuditorAgent(): Promise<AuditReport> {
    const remote = await request<AuditReport>('/agents/auditor/audit-report');
    if (remote.isOnline && remote.data) return remote.data;

    const store = getLocalStore();
    const stats = await this.getStats();
    const vencidos = store.compromisos.filter((c: Compromiso) => c.estatus === 'OVERDUE');
    const enProceso = store.compromisos.filter((c: Compromiso) => c.estatus === 'IN_PROGRESS');

    return {
      nivelRiesgo: vencidos.length > 1 ? 'ALTO' : (vencidos.length === 1 ? 'MEDIO' : 'BAJO'),
      indiceCumplimiento: stats.indice_cumplimiento,
      compromisosEnRiesgo: vencidos.length,
      compromisosEnProceso: enProceso.length,
      alertasInmediatas: vencidos.map((v: Compromiso) => ({
        id: v.id,
        descripcion: v.descripcion,
        responsable: v.responsable_nombre,
        fechaLimite: v.fecha_limite
      })),
      recomendacionesAuditor: [
        "Resolver de inmediato los acuerdos marcados como Vencidos antes de la próxima sesión ordinaria.",
        "Monitorear los acuerdos de alto impacto para prevenir desviaciones en la ejecución estratégica.",
        "Verificar que los consejeros independientes registren sus asesorías en el sistema para cómputo de hitos."
      ],
      auditoriaGeneradaEn: new Date().toISOString()
    };
  }
};
