import React from 'react';

const STATUS_META = {
  pending: { label: 'Contenido pendiente', className: 'status-badge--pending' },
  wip: { label: 'En progreso', className: 'status-badge--wip' },
  complete: { label: 'Completo', className: 'status-badge--complete' },
};

export function StatusBadge({ status = 'pending', label }) {
  const meta = STATUS_META[status] || STATUS_META.pending;
  return (
    <span className={`status-badge ${meta.className}`}>
      {label || meta.label}
    </span>
  );
}
