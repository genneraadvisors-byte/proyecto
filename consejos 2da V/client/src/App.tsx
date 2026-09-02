import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingView } from './components/LandingView';
import { DashboardView } from './components/DashboardView';
import { AdvisorsView } from './components/AdvisorsView';
import { LiveMeetingView } from './components/LiveMeetingView';
import { MinuteView } from './components/MinuteView';
import { KanbanView } from './components/KanbanView';
import { AgentLabView } from './components/AgentLabView';
import { ScheduleModal, InviteModal, CertificateModal } from './components/Modals';
import { api } from './services/api';
import {
  ViewType,
  DashboardStats,
  Consejero,
  Junta,
  Compromiso,
  Certificado,
  PlanType,
  CommitmentStatus
} from './types';

interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [isOnline, setIsOnline] = useState(false);
  const [loading, setLoading] = useState(true);

  // Core Data
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [consejeros, setConsejeros] = useState<Consejero[]>([]);
  const [juntas, setJuntas] = useState<Junta[]>([]);
  const [compromisos, setCompromisos] = useState<Compromiso[]>([]);
  const [certificados, setCertificados] = useState<Certificado[]>([]);

  // Selection & Modals
  const [activeJunta, setActiveJunta] = useState<Junta | null>(null);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState<Certificado | null>(null);

  // Toasts
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Load data
  const loadData = async () => {
    try {
      const health = await api.checkHealth();
      setIsOnline(health.online);

      const [s, c, j, acts, certs] = await Promise.all([
        api.getStats(),
        api.getConsejeros(),
        api.getJuntas(),
        api.getCompromisos(),
        api.getCertificados()
      ]);

      setStats(s);
      setConsejeros(c);
      setJuntas(j);
      setCompromisos(acts);
      setCertificados(certs);
      if (j.length > 0 && !activeJunta) {
        setActiveJunta(j[0]);
      }
    } catch (err) {
      console.error('Error loading data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(async () => {
      const health = await api.checkHealth();
      setIsOnline(health.online);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  // Update Plan
  const handleUpdatePlan = async (plan: PlanType) => {
    try {
      await api.updateEmpresa({ plan_activo: plan });
      await loadData();
      showToast(`Plan actualizado a: ${plan === 'BASIC_1' ? 'Básico (1 Consejero)' : (plan === 'GROWTH_3' ? 'Crecimiento (3 Consejeros)' : 'Consolidación (5 Consejeros)')}`);
    } catch (e) {
      showToast('Error al actualizar el plan', 'error');
    }
  };

  const handleSelectPlanAndGo = async (plan: PlanType) => {
    await handleUpdatePlan(plan);
    setCurrentView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Schedule Meeting
  const handleScheduleMeeting = async (data: Partial<Junta>) => {
    try {
      const nueva = await api.addJunta(data);
      await loadData();
      setActiveJunta(nueva);
      showToast('Sesión de consejo agendada correctamente');
    } catch (e) {
      showToast('Error al agendar junta', 'error');
    }
  };

  // Invite Advisor
  const handleInviteAdvisor = async (data: Partial<Consejero>) => {
    try {
      await api.addConsejero(data);
      await loadData();
      showToast(`Consejero ${data.nombre_completo} incorporado`);
    } catch (e: any) {
      showToast(e.message || 'Error al invitar consejero', 'error');
    }
  };

  // Delete Advisor
  const handleDeleteAdvisor = async (id: string) => {
    if (!confirm('¿Deseas remover a este consejero de la directiva?')) return;
    try {
      await api.deleteConsejero(id);
      await loadData();
      showToast('Consejero removido');
    } catch (e) {
      showToast('Error al remover consejero', 'error');
    }
  };

  // Emit Certificate
  const handleEmitCertificate = async (consejeroId: string) => {
    try {
      const cert = await api.emitirCertificado(consejeroId);
      await loadData();
      setActiveCertificate(cert);
      showToast('¡Certificado Digital C-Suite emitido y sellado!');
    } catch (e: any) {
      showToast(e.message || 'Error al emitir certificado', 'error');
    }
  };

  const handleViewCertificate = (consejero: Consejero) => {
    const cert = certificados.find(c => c.consejero_id === consejero.id);
    if (cert) {
      setActiveCertificate(cert);
    } else {
      handleEmitCertificate(consejero.id);
    }
  };

  // Update Commitment Status
  const handleUpdateCommitmentStatus = async (id: string, newStatus: CommitmentStatus) => {
    try {
      await api.updateCompromiso(id, { estatus: newStatus });
      await loadData();
      showToast(`Estado de acuerdo actualizado a: ${newStatus}`);
    } catch (e) {
      showToast('Error al actualizar compromiso', 'error');
    }
  };

  // Add Commitment
  const handleAddCommitment = async (data: Partial<Compromiso>) => {
    try {
      await api.addCompromiso(data);
      await loadData();
      showToast('Nuevo acuerdo registrado en la matriz');
    } catch (e) {
      showToast('Error al agregar compromiso', 'error');
    }
  };

  // Delete Commitment
  const handleDeleteCommitment = async (id: string) => {
    try {
      await api.deleteCompromiso(id);
      await loadData();
      showToast('Compromiso eliminado');
    } catch (e) {
      showToast('Error al eliminar', 'error');
    }
  };

  // Live Meeting Simulator -> Flujo B (Minuta con IA)
  const handleStartLiveMeeting = (junta: Junta | null) => {
    setActiveJunta(junta || juntas[0] || null);
    setCurrentView('live-meeting');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishMeetingFlowB = async (juntaId: string, transcript: string) => {
    try {
      const res = await api.callSecretaryAgent(juntaId, transcript);
      await loadData();
      showToast('¡Sesión finalizada y Acta Formal generada con IA!', 'success');
      // Transition directly to Minute View (Flujo B)
      setCurrentView('minute-view');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      showToast('Error al procesar el acta de la sesión', 'error');
    }
  };

  const handleViewMinute = (junta: Junta) => {
    setActiveJunta(junta);
    setCurrentView('minute-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-root">
      {/* Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        isOnline={isOnline}
        onOpenSchedule={() => setIsScheduleOpen(true)}
        onOpenInvite={() => setIsInviteOpen(true)}
      />

      {/* Main Views */}
      <main className="app-container main-content">
        {currentView === 'landing' && (
          <LandingView
            onNavigate={setCurrentView}
            onSelectPlan={handleSelectPlanAndGo}
          />
        )}

        {currentView === 'dashboard' && (
          <DashboardView
            stats={stats}
            juntas={juntas}
            compromisos={compromisos}
            onUpdatePlan={handleUpdatePlan}
            onNavigate={setCurrentView}
            onSelectJunta={setActiveJunta}
            onStartLiveMeeting={handleStartLiveMeeting}
            onViewMinute={handleViewMinute}
            onUpdateCommitmentStatus={handleUpdateCommitmentStatus}
            onOpenSchedule={() => setIsScheduleOpen(true)}
          />
        )}

        {currentView === 'advisors' && (
          <AdvisorsView
            consejeros={consejeros}
            certificados={certificados}
            onOpenInvite={() => setIsInviteOpen(true)}
            onEmitCertificate={handleEmitCertificate}
            onViewCertificate={handleViewCertificate}
            onViewSpecificCertificate={setActiveCertificate}
            onDeleteConsejero={handleDeleteAdvisor}
          />
        )}

        {currentView === 'live-meeting' && (
          <LiveMeetingView
            junta={activeJunta}
            consejeros={consejeros}
            onFinishMeeting={handleFinishMeetingFlowB}
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'minute-view' && (
          <MinuteView
            junta={activeJunta}
            empresa={stats?.empresa || null}
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'kanban' && (
          <KanbanView
            compromisos={compromisos}
            onUpdateStatus={handleUpdateCommitmentStatus}
            onAddCompromiso={handleAddCommitment}
            onDeleteCompromiso={handleDeleteCommitment}
          />
        )}

        {currentView === 'agents-lab' && (
          <AgentLabView />
        )}
      </main>

      {/* Modals */}
      <ScheduleModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        onSchedule={handleScheduleMeeting}
      />

      <InviteModal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        onInvite={handleInviteAdvisor}
        currentAdvisorsCount={consejeros.length}
        maxAdvisorsLimit={stats?.max_consejeros || 3}
      />

      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />

      {/* Feedback Toasts */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className="toast">
            <span>{t.type === 'error' ? '❌' : (t.type === 'info' ? 'ℹ️' : '✨')}</span>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
