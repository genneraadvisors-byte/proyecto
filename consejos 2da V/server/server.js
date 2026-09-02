/**
 * CONSEJOS DINÁMICOS V2 - REST API SERVER (EXPRESS)
 * Multi-Agent Corporate Governance Platform for SMEs & C-Suite Advisors
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// ============================================================================
// HEALTH & STATS
// ============================================================================
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'Consejos Dinámicos V2',
    version: '2.0.0',
    timestamp: new Date().toISOString(),
    database: 'SQLite Relational Storage Active'
  });
});

app.get('/api/stats', (req, res) => {
  try {
    const stats = db.getStats();
    res.json({ success: true, data: stats });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// EMPRESA (PYME)
// ============================================================================
app.get('/api/empresa', (req, res) => {
  try {
    res.json({ success: true, data: db.getEmpresa() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/empresa', (req, res) => {
  try {
    const updated = db.updateEmpresa(req.body);
    res.json({ success: true, data: updated, message: 'Datos de la PYME actualizados exitosamente' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// CONSEJEROS (C-SUITE DIRECTIVOS)
// ============================================================================
app.get('/api/consejeros', (req, res) => {
  try {
    res.json({ success: true, data: db.getConsejeros() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/consejeros', (req, res) => {
  try {
    const empresa = db.getEmpresa();
    const consejeros = db.getConsejeros();

    if (consejeros.length >= empresa.max_consejeros) {
      return res.status(400).json({
        success: false,
        error: `Has alcanzado el límite máximo de ${empresa.max_consejeros} consejeros para el plan ${empresa.plan_activo}. Mejora tu plan para incorporar más directivos.`
      });
    }

    const nuevo = db.addConsejero(req.body);
    res.status(201).json({ success: true, data: nuevo, message: 'Consejero incorporado correctamente' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/consejeros/:id', (req, res) => {
  try {
    const updated = db.updateConsejero(req.params.id, req.body);
    if (!updated) return res.status(404).json({ success: false, error: 'Consejero no encontrado' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/consejeros/:id', (req, res) => {
  try {
    const deleted = db.deleteConsejero(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, error: 'Consejero no encontrado' });
    res.json({ success: true, message: 'Consejero removido del consejo' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// JUNTAS DE CONSEJO
// ============================================================================
app.get('/api/juntas', (req, res) => {
  try {
    res.json({ success: true, data: db.getJuntas() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/juntas', (req, res) => {
  try {
    const nueva = db.addJunta(req.body);
    res.status(201).json({ success: true, data: nueva, message: 'Junta de consejo agendada con éxito' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/juntas/:id', (req, res) => {
  try {
    const updated = db.updateJunta(req.params.id, req.body);
    if (!updated) return res.status(404).json({ success: false, error: 'Junta no encontrada' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// COMPROMISOS / KANBAN
// ============================================================================
app.get('/api/compromisos', (req, res) => {
  try {
    res.json({ success: true, data: db.getCompromisos() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/compromisos', (req, res) => {
  try {
    const nuevo = db.addCompromiso(req.body);
    res.status(201).json({ success: true, data: nuevo, message: 'Compromiso registrado en la matriz' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/compromisos/:id', (req, res) => {
  try {
    const updated = db.updateCompromiso(req.params.id, req.body);
    if (!updated) return res.status(404).json({ success: false, error: 'Compromiso no encontrado' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/compromisos/:id', (req, res) => {
  try {
    const deleted = db.deleteCompromiso(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, error: 'Compromiso no encontrado' });
    res.json({ success: true, message: 'Compromiso eliminado' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// CERTIFICACIONES DIGITALES (HITOS 5 ASESORÍAS)
// ============================================================================
app.get('/api/certificados', (req, res) => {
  try {
    res.json({ success: true, data: db.getCertificaciones() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/certificados/emitir', (req, res) => {
  try {
    const { consejeroId } = req.body;
    if (!consejeroId) return res.status(400).json({ success: false, error: 'ID de consejero requerido' });

    const cert = db.emitirCertificado(consejeroId);
    res.status(201).json({
      success: true,
      data: cert,
      message: 'Certificado Digital C-Suite emitido y sellado criptográficamente'
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ============================================================================
// TRÍADA DE AGENTES DE IA (LAB & AUTOMATIZACIONES)
// ============================================================================

// 1. Agente Reclutador (LinkedIn)
app.post('/api/agents/recruiter/invite', (req, res) => {
  const { nombre, especialidad, modalidad } = req.body;
  const token = 'tok_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
  const inviteUrl = `https://consejosdinamicos.io/join?token=${token}&ref=gennera`;

  const linkedinPost = `🏛️ ¡Orgullo de Gobierno Corporativo!\n\nEn nombre de Gennera Advisory & Tech S.A.P.I., invitamos formalmente a ${nombre || 'un destacado Directivo'} a integrarse a nuestro Consejo de Administración en calidad de Consejero Independiente (${especialidad || 'Estrategia Empresarial'}).\n\nBajo el marco de mejores prácticas CCE y OECD, fortalecemos nuestras decisiones de alta dirección.\n\n#GobiernoCorporativo #CSuite #BoardOfDirectors #PYMEs #Liderazgo`;

  res.json({
    success: true,
    data: {
      invitationToken: token,
      inviteUrl,
      suggestedPostCopy: linkedinPost,
      status: 'INVITATION_GENERATED'
    }
  });
});

// 2. Agente Secretario (Google Meet Minutes & OECD Extraction)
app.post('/api/agents/secretary/generate-minute', (req, res) => {
  const { juntaId, transcriptText } = req.body;
  const empresa = db.getEmpresa();
  const junta = juntaId ? db.getJuntaById(juntaId) : null;
  const fechaStr = junta ? new Date(junta.fecha_programada).toLocaleDateString('es-MX', { dateStyle: 'full' }) : new Date().toLocaleDateString('es-MX', { dateStyle: 'full' });

  const generatedMinute = `# ACTA PROTOCOLARIA DE CONSEJO DE ADMINISTRACIÓN
**Sociedad:** ${empresa.nombre_comercial} (${empresa.razon_social || 'S.A.P.I. de C.V.'})
**Fecha de Sesión:** ${fechaStr}
**Modalidad:** Remota vía Google Meet con Asistencia de Agente Secretario IA
**Quórum:** Declarado legalmente instalado con el 100% de consejeros activos.

---

### I. ORDEN DEL DÍA
1. Verificación de quórum e instalación formal del Consejo.
2. Análisis de resultados operativos y proyecciones de flujo Q3-Q4.
3. Evaluación de directrices de ciberseguridad, gobierno de datos e IA.
4. Asignación de compromisos formales y fecha de próxima sesión.

---

### II. DELIBERACIONES Y ACUERDOS UNÁNIMES
1. **Acuerdo ORD-2026-01:** Se aprueba sin objeción el presupuesto de asignación tecnológica.
2. **Acuerdo ORD-2026-02:** Se establece la obligatoriedad de auditoría de compromisos con periodicidad quincenal.
3. **Acuerdo ORD-2026-03:** Se ratifica el cumplimiento estricto del Código de Mejores Prácticas de Gobierno Corporativo (CCE / OECD).

---

### III. SÍNTESIS DE LA TRANSCRIPCIÓN AUTOMATIZADA
${transcriptText || 'El Consejo deliberó sobre la necesidad imperiosa de mantener liquidez operativa y agilizar los planes de digitalización con el acompañamiento de los Consejeros Independientes.'}

---

**Firmado digitalmente para constancia:**
- Presidente del Consejo
- Secretario del Consejo (Agente IA Certificado)
- Consejeros Independientes Presentes`;

  // Extracted agreements
  const extractedActions = [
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
  ];

  if (juntaId) {
    db.updateJunta(juntaId, {
      minuta_markdown: generatedMinute,
      estado: 'COMPLETED'
    });
  }

  res.json({
    success: true,
    data: {
      minuta: generatedMinute,
      extractedActions,
      status: 'MINUTA_GENERATED_AND_ARCHIVED'
    }
  });
});

// 3. Agente Auditor (Risk & Compliance Analysis)
app.get('/api/agents/auditor/audit-report', (req, res) => {
  const stats = db.getStats();
  const compromisos = db.getCompromisos();
  const vencidos = compromisos.filter(c => c.estatus === 'OVERDUE');
  const enProceso = compromisos.filter(c => c.estatus === 'IN_PROGRESS');

  const riskLevel = vencidos.length > 1 ? 'ALTO' : (vencidos.length === 1 ? 'MEDIO' : 'BAJO');

  const recomendaciones = [
    "Priorizar de inmediato la resolución de los acuerdos marcados como Vencidos antes de la próxima sesión ordinaria.",
    "Convocar a sesión extraordinaria si el índice de cumplimiento desciende del 85%.",
    "Asegurar que cada consejero mantenga evidencia auditable de sus asesorías estratégicas."
  ];

  res.json({
    success: true,
    data: {
      nivelRiesgo: riskLevel,
      indiceCumplimiento: stats.indice_cumplimiento,
      compromisosEnRiesgo: vencidos.length,
      compromisosEnProceso: enProceso.length,
      alertasInmediatas: vencidos.map(v => ({
        id: v.id,
        descripcion: v.descripcion,
        responsable: v.responsable_nombre,
        fechaLimite: v.fecha_limite
      })),
      recomendacionesAuditor: recomendaciones,
      auditoriaGeneradaEn: new Date().toISOString()
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🏛️ Consejos Dinámicos V2 Backend corriendo en http://localhost:${PORT}`);
  console.log(`📊 Base de datos SQLite / Relational Store activa`);
});
