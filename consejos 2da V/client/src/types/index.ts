export type PlanType = 'BASIC_1' | 'GROWTH_3' | 'ENTERPRISE_5';

export type AdvisorTier = 'PRO_BONO' | 'PAID_MENTOR';

export type MeetingStatus = 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

export type CommitmentStatus = 'TODO' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';

export type StrategicImpact = 'ALTO' | 'MEDIO' | 'BAJO';

export interface Empresa {
  id: string;
  nombre_comercial: string;
  razon_social: string;
  rfc_o_tax_id: string;
  industria: string;
  plan_activo: PlanType;
  max_consejeros: number;
  email_contacto: string;
  created_at?: string;
  updated_at?: string;
}

export interface Consejero {
  id: string;
  nombre_completo: string;
  email: string;
  headline_puesto: string;
  modalidad_mentoria: AdvisorTier;
  tarifa_sesion: number;
  total_asesorias_completadas: number;
  hitos_certificados_emitidos: number;
  linkedin_profile_url?: string;
  rol_en_consejo?: string;
  created_at?: string;
}

export interface Junta {
  id: string;
  titulo: string;
  fecha_programada: string;
  duracion_estimada_min: number;
  enlace_google_meet: string;
  estado: MeetingStatus;
  minuta_markdown?: string | null;
  resumen_estrategico?: string;
  created_at?: string;
}

export interface Compromiso {
  id: string;
  junta_id?: string | null;
  descripcion: string;
  impacto_estrategico: StrategicImpact;
  responsable_nombre: string;
  responsable_email?: string;
  fecha_limite: string;
  estatus: CommitmentStatus;
  evidencia_resolucion?: string | null;
  created_at?: string;
}

export interface Certificado {
  id: string;
  consejero_id: string;
  consejero_nombre: string;
  folio_credencial: string;
  codigo_verificacion_hash: string;
  hitos_alcanzados: string;
  fecha_emision: string;
  estado: 'VALID' | 'REVOKED';
}

export interface DashboardStats {
  empresa: Empresa;
  total_consejeros: number;
  max_consejeros: number;
  consejeros_pro_bono: number;
  consejeros_remunerados: number;
  total_juntas: number;
  juntas_completadas: number;
  indice_cumplimiento: number;
  compromisos_resumen: {
    total: number;
    porHacer: number;
    enProceso: number;
    completados: number;
    vencidos: number;
  };
}

export interface AuditReport {
  nivelRiesgo: 'ALTO' | 'MEDIO' | 'BAJO';
  indiceCumplimiento: number;
  compromisosEnRiesgo: number;
  compromisosEnProceso: number;
  alertasInmediatas: Array<{
    id: string;
    descripcion: string;
    responsable: string;
    fechaLimite: string;
  }>;
  recomendacionesAuditor: string[];
  auditoriaGeneradaEn: string;
}

export type ViewType = 
  | 'landing' 
  | 'dashboard' 
  | 'advisors' 
  | 'live-meeting' 
  | 'minute-view' 
  | 'kanban' 
  | 'agents-lab';
