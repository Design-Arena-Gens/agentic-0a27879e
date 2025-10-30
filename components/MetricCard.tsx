import React from 'react';

type MetricCardProps = {
  label: string;
  value: string;
  caption?: string;
};

export function MetricCard({ label, value, caption }: MetricCardProps) {
  return (
    <div className="metric-card">
      <span className="metric-card__label">{label}</span>
      <p className="metric-card__value">{value}</p>
      {caption ? <span className="metric-card__caption">{caption}</span> : null}
    </div>
  );
}
