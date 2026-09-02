-- ============================================================================
-- CONSEJOS DINÁMICOS - ESQUEMA DE BASE DE DATOS RELACIONAL (POSTGRESQL / SUPABASE)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. TIPOS ENUMERADOS
CREATE TYPE plan_pyme_type AS ENUM ('BASIC_1', 'GROWTH_3', 'ENTERPRISE_5');
CREATE TYPE advisor_tier_type AS ENUM ('PRO_BONO', 'PAID_MENTOR');
CREATE TYPE meeting_status_type AS ENUM ('SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');
CREATE TYPE commitment_status_type AS ENUM ('TODO', 'IN_PROGRESS', 'COMPLETED', 'OVERDUE');
CREATE TYPE board_invitation_status AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED');

-- 2. TABLA: EMPRESAS (PYMES)
CREATE TABLE IF NOT EXISTS empresas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre_comercial VARCHAR(255) NOT NULL,
    razon_social VARCHAR(255),
    rfc_o_tax_id VARCHAR(50),
    industria VARCHAR(100) NOT NULL,
    plan_activo plan_pyme_type NOT NULL DEFAULT 'BASIC_1',
    max_consejeros INT GENERATED ALWAYS AS (
        CASE 
            WHEN plan_activo = 'BASIC_1' THEN 1
            WHEN plan_activo = 'GROWTH_3' THEN 3
            WHEN plan_activo = 'ENTERPRISE_5' THEN 5
        END
    ) STORED,
    email_contacto VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. TABLA: CONSEJEROS (ALTOS DIRECTIVOS)
CREATE TABLE IF NOT EXISTS consejeros (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre_completo VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    linkedin_profile_url VARCHAR(500),
    headline_puesto VARCHAR(255),
    modalidad_mentoria advisor_tier_type NOT NULL DEFAULT 'PRO_BONO',
    tarifa_sesion NUMERIC(10, 2) DEFAULT 0.00,
    total_asesorias_completadas INT DEFAULT 0,
    hitos_certificados_emitidos INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. TABLA INTERMEDIA: CONSEJO_MIEMBROS
CREATE TABLE IF NOT EXISTS consejo_miembros (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
    consejero_id UUID NOT NULL REFERENCES consejeros(id) ON DELETE CASCADE,
    rol_en_consejo VARCHAR(100) DEFAULT 'Consejero Independiente',
    invitation_token VARCHAR(255) UNIQUE,
    estado board_invitation_status DEFAULT 'PENDING',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    CONSTRAINT unique_empresa_consejero UNIQUE (empresa_id, consejero_id)
);

-- 5. TABLA: JUNTAS DE CONSEJO
CREATE TABLE IF NOT EXISTS juntas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
    titulo VARCHAR(255) NOT NULL,
    agenda JSONB NOT NULL DEFAULT '[]'::jsonb,
    fecha_programada TIMESTAMP WITH TIME ZONE NOT NULL,
    duracion_estimada_min INT DEFAULT 60,
    enlace_google_meet VARCHAR(500),
    google_calendar_event_id VARCHAR(255),
    recording_url VARCHAR(1000),
    transcript_url VARCHAR(1000),
    minuta_pdf_url VARCHAR(1000),
    minuta_markdown TEXT,
    resumen_estrategico TEXT,
    estado meeting_status_type DEFAULT 'SCHEDULED',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. TABLA: COMPROMISOS / ACCIONES
CREATE TABLE IF NOT EXISTS compromisos_acciones (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    junta_id UUID NOT NULL REFERENCES juntas(id) ON DELETE CASCADE,
    empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
    descripcion TEXT NOT NULL,
    impacto_estrategico VARCHAR(50) DEFAULT 'MEDIO',
    responsable_nombre VARCHAR(255) NOT NULL,
    responsable_email VARCHAR(255),
    fecha_limite DATE NOT NULL,
    estatus commitment_status_type DEFAULT 'TODO',
    evidencia_resolucion TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. TABLA: CERTIFICACIONES Y RECONOCIMIENTOS LINKEDIN
CREATE TABLE IF NOT EXISTS certificaciones_consejeros (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    consejero_id UUID NOT NULL REFERENCES consejeros(id) ON DELETE CASCADE,
    hito_alcanzado INT NOT NULL,
    certificate_id VARCHAR(100) UNIQUE NOT NULL,
    badge_asset_url VARCHAR(1000),
    linkedin_post_status VARCHAR(50) DEFAULT 'PENDING',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ÍNDICES DE RENDIMIENTO
CREATE INDEX IF NOT EXISTS idx_juntas_empresa ON juntas(empresa_id);
CREATE INDEX IF NOT EXISTS idx_compromisos_junta ON compromisos_acciones(junta_id);
CREATE INDEX IF NOT EXISTS idx_compromisos_empresa_estatus ON compromisos_acciones(empresa_id, estatus);
