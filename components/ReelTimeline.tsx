import React from 'react';

type TimelineEntry = {
  label: string;
  value: string;
};

type ReelTimelineProps = {
  title: string;
  entries: TimelineEntry[];
};

export function ReelTimeline({ title, entries }: ReelTimelineProps) {
  return (
    <section className="timeline">
      <h3>{title}</h3>
      <div className="timeline__grid">
        {entries.map((entry) => (
          <div className="timeline__item" key={entry.label}>
            <span className="timeline__label">{entry.label}</span>
            <span className="timeline__value">{entry.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
