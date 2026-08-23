import { useEffect, useRef, useState } from 'react';
import logoSrc from '@/imports/luxar-unpluggd-logo.png';
import {
  getState,
  subscribeToTimer,
  tickTimer,
  TimerState,
  TOTAL_SECONDS,
} from '@/timerStore';

function formatTime(secs: number) {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function Display() {
  const [state, setState] = useState<TimerState>(getState);
  const [flashOn, setFlashOn] = useState(false);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const flashRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Sync from store
  useEffect(() => {
    const unsub = subscribeToTimer((s) => setState(s));
    return unsub;
  }, []);

  // Tick interval for display-side interpolation
  useEffect(() => {
    tickRef.current = setInterval(() => {
      const s = tickTimer();
      setState(s);
    }, 250);
    return () => { if (tickRef.current) clearInterval(tickRef.current); };
  }, []);

  // Flash effect for final/timeup
  useEffect(() => {
    if (flashRef.current) clearInterval(flashRef.current);
    if (state.status === 'final' || state.status === 'timeup') {
      flashRef.current = setInterval(() => setFlashOn(v => !v), 600);
    } else {
      setFlashOn(false);
    }
    return () => { if (flashRef.current) clearInterval(flashRef.current); };
  }, [state.status]);

  const isAlert = state.status === 'final' || state.status === 'timeup';
  const progress = state.remaining / TOTAL_SECONDS;

  const statusLabel = {
    ready: 'READY TO BEGIN',
    running: 'LIVE',
    paused: 'PAUSED',
    final: 'FINAL MOMENTS',
    timeup: 'TIME IS UP',
  }[state.status];

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        backgroundColor: isAlert && flashOn ? '#5a0808' : '#0a0a08',
        transition: isAlert ? 'background-color 0.55s ease-in-out' : 'background-color 0.8s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        overflow: 'hidden',
        fontFamily: '"DM Sans", sans-serif',
        userSelect: 'none',
        cursor: 'none',
      }}
    >
      {/* Top: Logo */}
      <div style={{ paddingTop: '4vh', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
        <img
          src={logoSrc}
          alt="Luxar Unpluggd' — Curated Open Mic"
          style={{ height: 'clamp(60px, 9vh, 100px)', width: 'auto', objectFit: 'contain' }}
          draggable={false}
        />
      </div>

      {/* Center: Timer */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2.5vh' }}>
        {/* Timer digits */}
        <div
          style={{
            fontFamily: '"Cinzel", serif',
            fontSize: 'clamp(120px, 22vw, 340px)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            color: isAlert ? (flashOn ? '#f0ece4' : '#c0392b') : '#f0ece4',
            transition: isAlert ? 'color 0.5s ease-in-out' : 'color 0.4s ease',
            textShadow: isAlert
              ? flashOn
                ? '0 0 80px rgba(240,237,228,0.15)'
                : '0 0 60px rgba(192,57,43,0.4)'
              : '0 0 40px rgba(240,165,0,0.08)',
            animation: 'timer-in 0.5s ease',
          }}
        >
          {formatTime(state.remaining)}
        </div>

        {/* Tagline */}
        <div
          style={{
            fontFamily: '"Cinzel", serif',
            fontSize: 'clamp(13px, 1.6vw, 22px)',
            fontWeight: 400,
            letterSpacing: '0.35em',
            color: isAlert ? 'rgba(240,236,228,0.5)' : 'rgba(240,165,0,0.7)',
            transition: 'color 0.8s ease',
            textTransform: 'uppercase',
          }}
        >
          {state.status === 'timeup' ? 'TIME IS UP' : 'THE MOMENT IS YOURS'}
        </div>

        {/* Progress line */}
        <div
          style={{
            width: 'clamp(200px, 30vw, 480px)',
            height: '1px',
            backgroundColor: 'rgba(240,165,0,0.12)',
            position: 'relative',
            marginTop: '1.5vh',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: `${progress * 100}%`,
              backgroundColor: isAlert ? '#8b1a1a' : '#f0a500',
              transition: 'width 0.9s linear, background-color 0.6s ease',
            }}
          />
          {/* End dot */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 5,
              height: 5,
              borderRadius: '50%',
              backgroundColor: 'rgba(240,165,0,0.3)',
            }}
          />
        </div>

        {/* Status label */}
        <div
          style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 'clamp(10px, 1.1vw, 14px)',
            fontWeight: 500,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: isAlert ? 'rgba(240,236,228,0.4)' : 'rgba(240,165,0,0.4)',
            transition: 'color 0.6s ease',
          }}
        >
          {statusLabel}
        </div>
      </div>

      {/* Bottom: Footer */}
      <div
        style={{
          paddingBottom: '4vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          textTransform: 'uppercase',
        }}
      >
        <div
          style={{
            fontFamily: '"Cinzel", serif',
            fontSize: 'clamp(9px, 0.85vw, 12px)',
            fontWeight: 400,
            letterSpacing: '0.3em',
            color: 'rgba(240,165,0,0.25)',
          }}
        >
          LUXAR UNPLUGGD'&nbsp;&nbsp;·&nbsp;&nbsp;LIVE SESSION TIMER
        </div>

        <div
          style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 'clamp(7px, 0.65vw, 10px)',
            fontWeight: 500,
            letterSpacing: '0.25em',
            color: 'rgba(240,236,228,0.45)',
          }}
        >
          DESIGNED & DEVELOPED BY ATHARVA KAVISHWAR
        </div>
      </div>
    </div>
  );
}