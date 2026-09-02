import React, { useState } from 'react';
import { Compromiso, CommitmentStatus, StrategicImpact } from '../types';

interface KanbanViewProps {
  compromisos: Compromiso[];
  onUpdateStatus: (id: string, newStatus: CommitmentStatus) => void;
  onAddCompromiso: (data: Partial<Compromiso>) => void;
  onDeleteCompromiso: (id: string) => void;
}

const COLUMNS: { id: CommitmentStatus; title: string; color: string }[] = [
  { id: 'TODO', title: 'Por Iniciar', color: 'var(--status-todo)' },
  { id: 'IN_PROGRESS', title: 'En Proceso', color: 'var(--status-progress)' },
  { id: 'COMPLETED', title: 'Completado', color: 'var(--status-completed)' },
  { id: 'OVERDUE', title: 'Vencido / En Riesgo', color: 'var(--status-overdue)' },
];

export const KanbanView: React.FC<KanbanViewProps> = ({
  compromisos,
  onUpdateStatus,
  onAddCompromiso,
  onDeleteCompromiso
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newDesc, setNewDesc] = useState('');
  const [newResp, setNewResp] = useState('');
  const [newImpact, setNewImpact] = useState<StrategicImpact>('ALTO');
  const [newDate, setNewDate] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDesc.trim()) return;

    onAddCompromiso({
      descripcion: newDesc,
      responsable_nombre: newResp || 'Director General',
      impacto_estrategico: newImpact,
      fecha_limite: newDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      estatus: 'TODO'
    });

    setNewDesc('');
    setNewResp('');
    setShowAddForm(false);
  };

  return (
    <div className="kanban-wrapper" id="kanban-tracker-view">
      {/* Header */}
      <div className="section-header">
        <div>
          <div className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>AGENTE AUDITOR DE GOBERNANZA</div>
          <h2 className="section-title">Matriz Kanban de Acuerdos y Compromisos</h2>
          <p className="section-desc">
            Seguimiento riguroso de acuerdos tomados en las sesiones de Consejo de Administración.
          </p>
        </div>

        <button
          className="btn btn-gold"
          onClick={() => setShowAddForm(!showAddForm)}
          id="btn-add-commitment-kanban"
        >
          {showAddForm ? '✕ Cerrar Formulario' : '+ Registrar Acuerdo 📝'}
        </button>
      </div>

      {/* Inline Form to add commitment */}
      {showAddForm && (
        <form onSubmit={handleCreate} className="glass-panel" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Nuevo Compromiso de Consejo</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', gap: '1rem', alignItems: 'flex-end' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Descripción del Acuerdo</label>
              <input
                type="text"
                className="form-input"
                placeholder="Ej. Realizar auditoría externa de estados financieros..."
                value={newDesc}
                onChange={e => setNewDesc(e.target.value)}
                required
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Responsable</label>
              <input
                type="text"
                className="form-input"
                placeholder="Nombre o Puesto"
                value={newResp}
                onChange={e => setNewResp(e.target.value)}
              />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Impacto Estratégico</label>
              <select
                className="form-select"
                value={newImpact}
                onChange={e => setNewImpact(e.target.value as StrategicImpact)}
              >
                <option value="ALTO">ALTO</option>
                <option value="MEDIO">MEDIO</option>
                <option value="BAJO">BAJO</option>
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Fecha Límite</label>
              <input
                type="date"
                className="form-input"
                value={newDate}
                onChange={e => setNewDate(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-gold" style={{ height: '42px' }}>
              Guardar
            </button>
          </div>
        </form>
      )}

      {/* Kanban Board Columns */}
      <div className="kanban-board">
        {COLUMNS.map(col => {
          const colItems = compromisos.filter(c => c.estatus === col.id);

          return (
            <div key={col.id} className="kanban-col" id={`kanban-column-${col.id.toLowerCase()}`}>
              <div className="kanban-col-header">
                <div className="kanban-col-title">
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: col.color }} />
                  <span>{col.title}</span>
                </div>
                <span className="kanban-counter">{colItems.length}</span>
              </div>

              <div className="kanban-items">
                {colItems.map(item => (
                  <div key={item.id} className="kanban-card">
                    <div className="kanban-card-top">
                      <span className={`badge ${item.impacto_estrategico === 'ALTO' ? 'badge-red' : (item.impacto_estrategico === 'MEDIO' ? 'badge-gold' : 'badge-blue')}`}>
                        {item.impacto_estrategico}
                      </span>
                      <button
                        onClick={() => onDeleteCompromiso(item.id)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1rem' }}
                        title="Eliminar acuerdo"
                      >
                        &times;
                      </button>
                    </div>

                    <div className="kanban-card-desc">
                      {item.descripcion}
                    </div>

                    <div className="kanban-card-meta">
                      <span>👤 {item.responsable_nombre}</span>
                      <span>📅 {item.fecha_limite}</span>
                    </div>

                    {/* Move status buttons */}
                    <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.75rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                      {COLUMNS.filter(c => c.id !== item.estatus).map(targetCol => (
                        <button
                          key={targetCol.id}
                          className="btn btn-outline btn-sm"
                          style={{ fontSize: '0.68rem', padding: '0.2rem 0.45rem' }}
                          onClick={() => onUpdateStatus(item.id, targetCol.id)}
                          title={`Mover a ${targetCol.title}`}
                        >
                          &rarr; {targetCol.title.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                {colItems.length === 0 && (
                  <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    Sin acuerdos en esta columna
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
