import React from 'react';

type ReelSessionCardProps = {
  index: number;
  focusLength: number;
  breakLength: number;
  startsAt: string;
  endsAt: string;
};

export function ReelSessionCard({ index, focusLength, breakLength, startsAt, endsAt }: ReelSessionCardProps) {
  return (
    <article className="reel-card" aria-label={`Session ${index + 1}`}>
      <header className="reel-card__header">
        <span className="reel-card__badge">#{index + 1}</span>
        <span className="reel-card__time">{startsAt}</span>
      </header>
      <div className="reel-card__body">
        <p className="reel-card__title">Focus burst</p>
        <p className="reel-card__duration">{focusLength} sec</p>
        <div className="reel-card__divider" aria-hidden="true" />
        <p className="reel-card__subtitle">Break</p>
        <p className="reel-card__break">{breakLength} min</p>
      </div>
      <footer className="reel-card__footer">
        <span className="reel-card__time">{endsAt}</span>
      </footer>
    </article>
  );
}
