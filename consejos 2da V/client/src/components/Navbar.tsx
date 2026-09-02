import React from 'react';
import { ViewType } from '../types';

interface NavbarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  isOnline: boolean;
  onOpenSchedule: () => void;
  onOpenInvite: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  isOnline,
  onOpenSchedule,
  onOpenInvite
}) => {
  return (
    <nav className="navbar" id="top-navigation">
      <div className="app-container nav-inner">
        {/* Brand */}
        <div className="brand-area" onClick={() => onNavigate('landing')} id="brand-logo-btn">
          <div className="brand-badge">
            <svg viewBox="0 0 24 24">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
          <div className="brand-title">
            CONSEJOS <span>DINÁMICOS</span>
            <span className="brand-version">V2</span>
          </div>
        </div>

        {/* Nav Tabs */}
        <div className="nav-tabs" role="tablist">
          <button
            className={`nav-tab-btn ${currentView === 'landing' ? 'active' : ''}`}
            onClick={() => onNavigate('landing')}
            id="tab-landing"
          >
            🌟 Inicio
          </button>
          <button
            className={`nav-tab-btn ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => onNavigate('dashboard')}
            id="tab-dashboard"
          >
            🏛️ Portal PYME
          </button>
          <button
            className={`nav-tab-btn ${currentView === 'advisors' ? 'active' : ''}`}
            onClick={() => onNavigate('advisors')}
            id="tab-advisors"
          >
            👔 Altos Directivos
          </button>
          <button
            className={`nav-tab-btn ${currentView === 'live-meeting' ? 'active' : ''}`}
            onClick={() => onNavigate('live-meeting')}
            id="tab-live-meeting"
          >
            🔴 Sesión en Vivo
          </button>
          <button
            className={`nav-tab-btn ${currentView === 'kanban' ? 'active' : ''}`}
            onClick={() => onNavigate('kanban')}
            id="tab-kanban"
          >
            📋 Matriz Kanban
          </button>
          <button
            className={`nav-tab-btn ${currentView === 'agents-lab' ? 'active' : ''}`}
            onClick={() => onNavigate('agents-lab')}
            id="tab-agents-lab"
          >
            🤖 Lab Agentes
          </button>
        </div>

        {/* Status Pill & Action Buttons */}
        <div className="nav-actions">
          <div
            className={`status-pill ${isOnline ? '' : 'offline'}`}
            title={isOnline ? 'Conectado al servidor Express y SQLite' : 'Operando con base de datos local autónoma'}
            id="backend-status-indicator"
          >
            <span className="status-dot" />
            {isOnline ? '🟢 Backend SQLite' : '🟡 Modo Autónomo'}
          </div>

          <button className="btn btn-outline btn-sm" onClick={onOpenInvite} id="nav-btn-invite">
            + Invitar Consejero
          </button>
          <button className="btn btn-gold btn-sm" onClick={onOpenSchedule} id="nav-btn-schedule">
            📅 Agendar Sesión
          </button>
        </div>
      </div>
    </nav>
  );
};
