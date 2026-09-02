# Consejos Dinámicos 🏛️🤖
> **Plataforma Premium de Gobierno Corporativo Automatizado con Agentes de IA para PYMEs y Altos Directivos**

![Consejos Dinámicos](https://img.shields.io/badge/AI_Governance-Active-success?style=for-the-badge&logo=google)
![Licencia](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![Status](https://img.shields.io/badge/Release-v1.0.0-gold?style=for-the-badge)

---

## 🌟 Descripción General

**Consejos Dinámicos** es una solución tecnológica diseñada para profesionalizar el Gobierno Corporativo en pequeñas y medianas empresas (PYMEs) mediante la orquestación de 3 agentes autónomos de Inteligencia Artificial y la integración de Altos Directivos (C-Suite) en esquemas Pro-Bono y Remunerados.

---

## 🤖 Tríada de Agentes de IA

1. **Agente Reclutador (LinkedIn Agent)**:
   - Match inteligente entre requerimientos de la PYME y directivos C-Suite.
   - Generación de enlaces dinámicos con tokens seguros de invitación.
   - Emisión de Certificados Digitales con folio criptográfico al cumplir el hito de **5 asesorías estratégicas**.
   - Redacción de posts automáticos listos para LinkedIn API.

2. **Agente Secretario (Minute & Governance Agent)**:
   - Ingesta y análisis de audio/transcripción de sesiones de **Google Meet**.
   - Redacción automática de **Actas Formales de Consejo** alineadas al Código de Mejores Prácticas de Gobierno Corporativo (CCE / OECD).
   - Generación instantánea de **PDF Ejecutivo Imprimible** con firmas digitales.

3. **Agente Auditor (Dashboard & Action Tracker)**:
   - Extracción de compromisos, responsables y fechas de vencimiento.
   - Sincronización en tiempo real del estado de tareas (*Por Hacer, En Proceso, Completado, Vencido*).
   - Cálculo del **Índice de Cumplimiento** y alertas de riesgo a 48h de vencimiento.

---

## 📐 Planes PYME
- **Plan Básico (1 Consejero)**: Para PYMEs en fase inicial.
- **Plan Crecimiento (3 Consejeros)**: Enfoque multidisciplinario (Finanzas, Legal y Tecnología).
- **Plan Consolidación (5 Consejeros)**: Comités especializados de auditoría y riesgos.

---

## 🗄️ Esquema de Base de Datos
El archivo [`schema.sql`](schema.sql) contiene el código DDL listo para **PostgreSQL / Supabase**:
- `empresas` (Planes de 1, 3 o 5 consejeros).
- `consejeros` (Modalidad Pro-Bono vs. Pago y contador de asesorías).
- `juntas` (Metadatos, enlaces Meet y minutas).
- `compromisos_acciones` (Matriz de seguimiento y semáforos de auditoría).
- `certificaciones_consejeros` (Hitos de reconocimiento).

---

## 🚀 Despliegue en GitHub Pages

1. Sube este repositorio a tu cuenta de GitHub (`genneraadvisors-byte`).
2. Ve a **Settings > Pages** en tu repositorio en GitHub.
3. En **Branch**, selecciona `main` y la carpeta `/ (root)`.
4. ¡Tu aplicación estará publicada y disponible en internet gratis!

---
Desarrollado con arquitectura **Antigravity AI**.
