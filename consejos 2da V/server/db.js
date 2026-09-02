/**
 * CONSEJOS DINÁMICOS V2 - DATABASE ENGINE & RELATIONAL STORE
 * Compatible with SQLite3 / node:sqlite and persistent JSON database
 */

const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'database.json');
const SQLITE_FILE = path.join(__dirname, 'database.sqlite');

// Initial seed data based on OECD / CCE Corporate Governance structure
const INITIAL_DATA = {
  empresa: {
    id: "e1a9c402-99cb-4d32-9b2f-8d2a58b901a1",
    nombre_comercial: "Gennera Advisory & Tech S.A.P.I.",
    razon_social: "Gennera Soluciones Empresariales S.A.P.I. de C.V.",
    rfc_o_tax_id: "GSE210901ABC",
    industria: "Servicios Financieros & Consultoría",
    plan_activo: "GROWTH_3", // BASIC_1, GROWTH_3, ENTERPRISE_5
    max_consejeros: 3,
    email_contacto: "contacto@gennera.com",
    created_at: new Date().toISOString()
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
      linkedin_profile_url: "https://linkedin.com/in/roberto-garza-sada",
      rol_en_consejo: "Consejero Independiente - Finanzas",
      created_at: "2026-01-10T10:00:00Z"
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
      linkedin_profile_url: "https://linkedin.com/in/valeria-montesinos",
      rol_en_consejo: "Consejera Independiente - Transformación Digital",
      created_at: "2026-02-14T11:00:00Z"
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
      linkedin_profile_url: "https://linkedin.com/in/alejandro-banuelos",
      rol_en_consejo: "Secretario No Miembro / Auditor",
      created_at: "2026-03-01T09:00:00Z"
    }
  ],
  juntas: [
    {
      id: "j-2026-01",
      titulo: "1ª Sesión Ordinaria de Consejo: Planeación Estratégica Q3-Q4",
      fecha_programada: "2026-08-15T10:00:00Z",
      duracion_estimada_min: 60,
      enlace_google_meet: "https://meet.google.com/cdv-governance-demo",
      estado: "COMPLETED",
      minuta_markdown: "# ACTA DE SESIÓN ORDINARIA DE CONSEJO DE ADMINISTRACIÓN\n**Sociedad:** Gennera Soluciones Empresariales S.A.P.I. de C.V.\n**Fecha:** 15 de Agosto de 2026\n**Asistencia:** Lic. Roberto Garza, Dra. Valeria Montesinos, Mtro. Alejandro Bañuelos.\n\n### ACUERDOS PRINCIPALES:\n1. Aprobación unánime del presupuesto de transformación de infraestructura cloud.\n2. Implementación de matriz de riesgos para auditoría de cumplimiento semestral.\n3. Ratificación de comités de gobernanza conforme a lineamientos CCE.",
      resumen_estrategico: "Revisión trimestral de metas de liquidez, expansión comercial e implementación de agentes IA.",
      created_at: "2026-08-15T12:00:00Z"
    },
    {
      id: "j-2026-02",
      titulo: "2ª Sesión Extraordinaria: Aprobación de Plan de Expansión y Fondos",
      fecha_programada: "2026-09-18T16:00:00Z",
      duracion_estimada_min: 75,
      enlace_google_meet: "https://meet.google.com/meet-exp-2026",
      estado: "SCHEDULED",
      minuta_markdown: null,
      resumen_estrategico: "Evaluación de propuesta de ronda de capital semilla y apertura de nueva línea de consultoría automatizada.",
      created_at: "2026-08-28T09:30:00Z"
    }
  ],
  compromisos_acciones: [
    {
      id: "act-01",
      junta_id: "j-2026-01",
      descripcion: "Entregar modelo de proyección de flujo de caja Q4 auditado",
      impacto_estrategico: "ALTO",
      responsable_nombre: "Lic. Roberto Garza Sada",
      responsable_email: "roberto.garza@directivos.mx",
      fecha_limite: "2026-09-10",
      estatus: "IN_PROGRESS", // TODO, IN_PROGRESS, COMPLETED, OVERDUE
      evidencia_resolucion: "Se preparó el modelo preliminar en Excel con sensibilidad a tasa de interés.",
      created_at: "2026-08-15T11:00:00Z"
    },
    {
      id: "act-02",
      junta_id: "j-2026-01",
      descripcion: "Seleccionar proveedor de ciberseguridad e infraestructura SOC",
      impacto_estrategico: "ALTO",
      responsable_nombre: "Dra. Valeria Montesinos",
      responsable_email: "valeria.montesinos@csuite.com",
      fecha_limite: "2026-09-05",
      estatus: "TODO",
      evidencia_resolucion: null,
      created_at: "2026-08-15T11:05:00Z"
    },
    {
      id: "act-03",
      junta_id: "j-2026-01",
      descripcion: "Redactar estatuto del Comité de Ética y Cumplimiento Normativo",
      impacto_estrategico: "MEDIO",
      responsable_nombre: "Mtro. Alejandro Bañuelos",
      responsable_email: "alejandro.b@governance.org",
      fecha_limite: "2026-08-30",
      estatus: "COMPLETED",
      evidencia_resolucion: "Documento de estatuto firmado y anexado al acta protocolaria.",
      created_at: "2026-08-15T11:10:00Z"
    },
    {
      id: "act-04",
      junta_id: "j-2026-01",
      descripcion: "Renovación de póliza de Directores y Oficiales (D&O)",
      impacto_estrategico: "MEDIO",
      responsable_nombre: "Dirección Jurídica",
      responsable_email: "juridico@gennera.com",
      fecha_limite: "2026-08-25",
      estatus: "OVERDUE",
      evidencia_resolucion: null,
      created_at: "2026-08-15T11:15:00Z"
    }
  ],
  certificaciones_consejeros: [
    {
      id: "cert-001",
      consejero_id: "c101",
      consejero_nombre: "Lic. Roberto Garza Sada",
      folio_credencial: "CDV-CERT-2026-F0891A",
      codigo_verificacion_hash: "0x89f2e34b12c8a994ef03d7c5b6108e4a991823bc",
      hitos_alcanzados: "5 Asesorías Estratégicas C-Suite Completadas",
      fecha_emision: "2026-08-20T14:30:00Z",
      estado: "VALID"
    }
  ]
};

// Database persistence wrapper
class DatabaseStore {
  constructor() {
    this.data = this.loadData();
  }

  loadData() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('⚠️ Error al leer database.json, inicializando datos por defecto:', e.message);
    }
    this.saveData(INITIAL_DATA);
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }

  saveData(data = this.data) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    } catch (e) {
      console.error('❌ Error guardando en database.json:', e.message);
    }
  }

  // Empresa
  getEmpresa() {
    return this.data.empresa;
  }

  updateEmpresa(updates) {
    this.data.empresa = {
      ...this.data.empresa,
      ...updates,
      updated_at: new Date().toISOString()
    };
    if (updates.plan_activo) {
      const planLimits = { 'BASIC_1': 1, 'GROWTH_3': 3, 'ENTERPRISE_5': 5 };
      this.data.empresa.max_consejeros = planLimits[updates.plan_activo] || 3;
    }
    this.saveData();
    return this.data.empresa;
  }

  // Consejeros
  getConsejeros() {
    return this.data.consejeros;
  }

  getConsejeroById(id) {
    return this.data.consejeros.find(c => c.id === id);
  }

  addConsejero(consejero) {
    const newConsejero = {
      id: 'c' + Date.now().toString(36),
      nombre_completo: consejero.nombre_completo,
      email: consejero.email,
      headline_puesto: consejero.headline_puesto || 'Consejero Independiente',
      modalidad_mentoria: consejero.modalidad_mentoria || 'PRO_BONO',
      tarifa_sesion: Number(consejero.tarifa_sesion) || 0,
      total_asesorias_completadas: Number(consejero.total_asesorias_completadas) || 0,
      hitos_certificados_emitidos: 0,
      linkedin_profile_url: consejero.linkedin_profile_url || '',
      rol_en_consejo: consejero.rol_en_consejo || 'Consejero Independiente',
      created_at: new Date().toISOString()
    };
    this.data.consejeros.push(newConsejero);
    this.saveData();
    return newConsejero;
  }

  updateConsejero(id, updates) {
    const idx = this.data.consejeros.findIndex(c => c.id === id);
    if (idx === -1) return null;
    this.data.consejeros[idx] = { ...this.data.consejeros[idx], ...updates, updated_at: new Date().toISOString() };
    this.saveData();
    return this.data.consejeros[idx];
  }

  deleteConsejero(id) {
    const initialLen = this.data.consejeros.length;
    this.data.consejeros = this.data.consejeros.filter(c => c.id !== id);
    const deleted = this.data.consejeros.length < initialLen;
    if (deleted) this.saveData();
    return deleted;
  }

  // Juntas
  getJuntas() {
    return this.data.juntas;
  }

  getJuntaById(id) {
    return this.data.juntas.find(j => j.id === id);
  }

  addJunta(junta) {
    const newJunta = {
      id: 'j-' + Date.now(),
      titulo: junta.titulo || 'Sesión de Consejo de Administración',
      fecha_programada: junta.fecha_programada || new Date().toISOString(),
      duracion_estimada_min: Number(junta.duracion_estimada_min) || 60,
      enlace_google_meet: junta.enlace_google_meet || 'https://meet.google.com/cdv-' + Math.random().toString(36).substring(2, 7),
      estado: junta.estado || 'SCHEDULED',
      minuta_markdown: junta.minuta_markdown || null,
      resumen_estrategico: junta.resumen_estrategico || '',
      created_at: new Date().toISOString()
    };
    this.data.juntas.unshift(newJunta);
    this.saveData();
    return newJunta;
  }

  updateJunta(id, updates) {
    const idx = this.data.juntas.findIndex(j => j.id === id);
    if (idx === -1) return null;
    this.data.juntas[idx] = { ...this.data.juntas[idx], ...updates, updated_at: new Date().toISOString() };
    this.saveData();
    return this.data.juntas[idx];
  }

  // Compromisos
  getCompromisos() {
    return this.data.compromisos_acciones;
  }

  addCompromiso(item) {
    const newCompromiso = {
      id: 'act-' + Date.now().toString(36),
      junta_id: item.junta_id || (this.data.juntas[0] ? this.data.juntas[0].id : null),
      descripcion: item.descripcion,
      impacto_estrategico: item.impacto_estrategico || 'MEDIO',
      responsable_nombre: item.responsable_nombre || 'Director General',
      responsable_email: item.responsable_email || '',
      fecha_limite: item.fecha_limite || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      estatus: item.estatus || 'TODO',
      evidencia_resolucion: item.evidencia_resolucion || null,
      created_at: new Date().toISOString()
    };
    this.data.compromisos_acciones.push(newCompromiso);
    this.saveData();
    return newCompromiso;
  }

  updateCompromiso(id, updates) {
    const idx = this.data.compromisos_acciones.findIndex(a => a.id === id);
    if (idx === -1) return null;
    this.data.compromisos_acciones[idx] = { ...this.data.compromisos_acciones[idx], ...updates, updated_at: new Date().toISOString() };
    this.saveData();
    return this.data.compromisos_acciones[idx];
  }

  deleteCompromiso(id) {
    const initialLen = this.data.compromisos_acciones.length;
    this.data.compromisos_acciones = this.data.compromisos_acciones.filter(a => a.id !== id);
    const deleted = this.data.compromisos_acciones.length < initialLen;
    if (deleted) this.saveData();
    return deleted;
  }

  // Certificaciones
  getCertificaciones() {
    return this.data.certificaciones_consejeros;
  }

  emitirCertificado(consejeroId) {
    const consejero = this.getConsejeroById(consejeroId);
    if (!consejero) throw new Error('Consejero no encontrado');

    const folio = 'CDV-CERT-' + new Date().getFullYear() + '-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const hash = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

    const cert = {
      id: 'cert-' + Date.now(),
      consejero_id: consejeroId,
      consejero_nombre: consejero.nombre_completo,
      folio_credencial: folio,
      codigo_verificacion_hash: hash,
      hitos_alcanzados: `${consejero.total_asesorias_completadas} Asesorías Estratégicas C-Suite Completadas`,
      fecha_emision: new Date().toISOString(),
      estado: 'VALID'
    };

    this.data.certificaciones_consejeros.push(cert);
    this.updateConsejero(consejeroId, {
      hitos_certificados_emitidos: (consejero.hitos_certificados_emitidos || 0) + 1
    });

    this.saveData();
    return cert;
  }

  // KPIs
  getStats() {
    const consejeros = this.getConsejeros();
    const juntas = this.getJuntas();
    const compromisos = this.getCompromisos();
    const empresa = this.getEmpresa();

    const completados = compromisos.filter(c => c.estatus === 'COMPLETED').length;
    const totalCompromisos = compromisos.length;
    const indiceCumplimiento = totalCompromisos > 0 ? Math.round((completados / totalCompromisos) * 100) : 100;

    const vencidos = compromisos.filter(c => c.estatus === 'OVERDUE').length;
    const enProceso = compromisos.filter(c => c.estatus === 'IN_PROGRESS').length;
    const porHacer = compromisos.filter(c => c.estatus === 'TODO').length;

    return {
      empresa,
      total_consejeros: consejeros.length,
      max_consejeros: empresa.max_consejeros,
      consejeros_pro_bono: consejeros.filter(c => c.modalidad_mentoria === 'PRO_BONO').length,
      consejeros_remunerados: consejeros.filter(c => c.modalidad_mentoria === 'PAID_MENTOR').length,
      total_juntas: juntas.length,
      juntas_completadas: juntas.filter(j => j.estado === 'COMPLETED').length,
      indice_cumplimiento: indiceCumplimiento,
      compromisos_resumen: {
        total: totalCompromisos,
        porHacer,
        enProceso,
        completados,
        vencidos
      }
    };
  }
}

const db = new DatabaseStore();
module.exports = db;
