'use client';

import { useMemo, useState } from 'react';
import { MetricCard } from '@/components/MetricCard';
import { ReelSessionCard } from '@/components/ReelSessionCard';
import { ReelTimeline } from '@/components/ReelTimeline';

type SessionPlan = {
  focusSeconds: number;
  breakMinutes: number;
  startsAt: string;
  endsAt: string;
};

const BASELINE_MINUTES = 180;

function formatClock(totalSeconds: number) {
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);
  const clampedHours = ((hours % 24) + 24) % 24;
  const period = clampedHours >= 12 ? 'PM' : 'AM';
  const displayHours = clampedHours % 12 === 0 ? 12 : clampedHours % 12;
  const paddedMinutes = minutes.toString().padStart(2, '0');
  return `${displayHours}:${paddedMinutes} ${period}`;
}

function buildSchedule(
  sessionCount: number,
  focusSeconds: number,
  breakMinutes: number,
  anchorHour = 9
): SessionPlan[] {
  const schedule: SessionPlan[] = [];
  let currentSeconds = anchorHour * 3600;

  for (let i = 0; i < sessionCount; i += 1) {
    const startsAt = formatClock(currentSeconds);
    currentSeconds += focusSeconds;
    const endsAt = formatClock(currentSeconds);

    schedule.push({
      focusSeconds,
      breakMinutes,
      startsAt,
      endsAt
    });

    if (i !== sessionCount - 1) {
      currentSeconds += breakMinutes * 60;
    }
  }

  return schedule;
}

export default function Home() {
  const [dailyLimitMinutes, setDailyLimitMinutes] = useState(90);
  const [sessionLengthSeconds, setSessionLengthSeconds] = useState(45);
  const [breakLengthMinutes, setBreakLengthMinutes] = useState(5);
  const [autoLock, setAutoLock] = useState(true);

  const sessionCount = useMemo(() => {
    const totalSeconds = dailyLimitMinutes * 60;
    return Math.max(1, Math.floor(totalSeconds / sessionLengthSeconds));
  }, [dailyLimitMinutes, sessionLengthSeconds]);

  const totalBreakMinutes = useMemo(() => {
    return Math.max(0, (sessionCount - 1) * breakLengthMinutes);
  }, [sessionCount, breakLengthMinutes]);

  const totalFocusMinutes = useMemo(() => {
    return Math.round((sessionCount * sessionLengthSeconds) / 60);
  }, [sessionCount, sessionLengthSeconds]);

  const savedMinutes = Math.max(0, BASELINE_MINUTES - dailyLimitMinutes);

  const schedule = useMemo(
    () => buildSchedule(sessionCount, sessionLengthSeconds, breakLengthMinutes),
    [sessionCount, sessionLengthSeconds, breakLengthMinutes]
  );

  const timelineEntries = useMemo(
    () => [
      { label: 'Focus bursts', value: `${sessionCount}` },
      { label: 'Screen time', value: `${totalFocusMinutes} min` },
      { label: 'Recovery', value: `${totalBreakMinutes} min` },
      { label: 'Saved today', value: `${savedMinutes} min` }
    ],
    [sessionCount, totalFocusMinutes, totalBreakMinutes, savedMinutes]
  );

  return (
    <main className="page">
      <section className="hero">
        <div className="hero__badge">Mindful device streak</div>
        <h1>Limit phone time with reel-sized focus bursts</h1>
        <p>
          Craft intentional sessions that feel like scrolling shorts—but end with a built-in pause. Build
          healthier habits with a rhythm that keeps you in control.
        </p>
      </section>

      <section className="grid">
        <article className="planner">
          <h2>Session designer</h2>
          <p className="planner__helper">Tune your reel-sized bursts and we&apos;ll handle the break reminders.</p>

          <div className="control">
            <label htmlFor="dailyLimit">
              Daily limit <span>{dailyLimitMinutes} min</span>
            </label>
            <input
              id="dailyLimit"
              type="range"
              min={30}
              max={240}
              step={15}
              value={dailyLimitMinutes}
              onChange={(event) => setDailyLimitMinutes(Number(event.target.value))}
            />
            <div className="control__scale">
              <span>30</span>
              <span>240</span>
            </div>
          </div>

          <div className="control">
            <label htmlFor="sessionLength">
              Reel duration <span>{sessionLengthSeconds} sec</span>
            </label>
            <input
              id="sessionLength"
              type="range"
              min={15}
              max={120}
              step={5}
              value={sessionLengthSeconds}
              onChange={(event) => setSessionLengthSeconds(Number(event.target.value))}
            />
            <div className="control__scale">
              <span>15</span>
              <span>120</span>
            </div>
          </div>

          <div className="control">
            <label htmlFor="breakLength">
              Breath break <span>{breakLengthMinutes} min</span>
            </label>
            <input
              id="breakLength"
              type="range"
              min={2}
              max={20}
              step={1}
              value={breakLengthMinutes}
              onChange={(event) => setBreakLengthMinutes(Number(event.target.value))}
            />
            <div className="control__scale">
              <span>2</span>
              <span>20</span>
            </div>
          </div>

          <div className="toggle">
            <div>
              <p>Auto lock when break starts</p>
              <span>We&apos;ll nudge you off the feed after every focus burst.</span>
            </div>
            <button
              type="button"
              className={`toggle__switch ${autoLock ? 'toggle__switch--active' : ''}`}
              onClick={() => setAutoLock((previous) => !previous)}
              aria-pressed={autoLock}
            >
              <span className="visually-hidden">Toggle auto lock</span>
              <span className="toggle__thumb" />
            </button>
          </div>

          <div className="planner__metrics">
            <MetricCard label="Focus bursts" value={sessionCount.toString()} caption="per day" />
            <MetricCard label="Break time" value={`${totalBreakMinutes} min`} caption="recovery" />
            <MetricCard label="Saved screen time" value={`${savedMinutes} min`} caption="vs last binge" />
          </div>
        </article>

        <section className="reel-stack" aria-label="Reel session preview">
          <h2>Today&apos;s rhythm</h2>
          <p className="reel-stack__helper">
            Each reel ends before the doom scroll kicks in. Micro-celebrate the pause.
          </p>

          <div className="reel-stack__list">
            {schedule.slice(0, 6).map((session, index) => (
              <ReelSessionCard
                key={`${session.startsAt}-${index}`}
                index={index}
                focusLength={session.focusSeconds}
                breakLength={session.breakMinutes}
                startsAt={session.startsAt}
                endsAt={session.endsAt}
              />
            ))}
          </div>

          {schedule.length > 6 ? (
            <span className="reel-stack__more">
              +{schedule.length - 6} more bursts scheduled
            </span>
          ) : null}

          <div className="reel-stack__cta">
            <button type="button">Start first reel</button>
            <span>Timer opens in a focused overlay with haptic nudge.</span>
          </div>
        </section>
      </section>

      <section className="insights">
        <ReelTimeline title="Daily limits snapshot" entries={timelineEntries} />
        <article className="insights__card">
          <h3>Habit hack</h3>
          <p>
            Pair each break with a simple reset ritual—stretch, breathe, or look away for 20 seconds. The
            shorter the loop, the easier it is to repeat without getting trapped in endless scrolls.
          </p>
        </article>
        <article className="insights__card insights__card--accent">
          <h3>Stay consistent</h3>
          <p>
            Keep the rhythm for three days to unlock streak mode. We&apos;ll gradually extend break windows to
            lower your dependency while keeping the joyful micro-content energy.
          </p>
        </article>
      </section>
    </main>
  );
}
