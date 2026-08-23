import { useEffect, useRef, useState } from 'react';
import logoSrc from '@/imports/WhatsApp_Image_2026-08-23_at_3.59.24_PM.jpeg';
import {
  getState,
  subscribeToTimer,
  tickTimer,
  startTimer,
  pauseTimer,
  resetTimer,
  TimerState,
  TOTAL_SECONDS,
} from '@/timerStore';

function formatTime(secs: number) {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

const STATUS_META: Record<TimerState['status'], { label: string; color: string }> = {
  ready:   { label: 'READY TO BEGIN', color: '#a09a8e' },
  running: { label: 'RUNNING',        color: '#f0a500' },
  paused:  { label: 'PAUSED',         color: '#f0a500' },
  final:   { label: 'FINAL MOMENTS',  color: '#c0392b' },
  timeup:  { label: 'TIME IS UP',     color: '#c0392b' },
};

export default function Control() {
  const [state, setState] = useState<TimerState>(getState);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const unsub = subscribeToTimer((s) => setState(s));
    return unsub;
  }, []);

  useEffect(() => {
    tickRef.current = setInterval(() => {
      const s = tickTimer();
      setState(s);
    }, 250);
    return () => { if (tickRef.current) clearInterval(tickRef.current); };
  }, []);

  const meta = STATUS_META[state.status];
  const progress = state.remaining / TOTAL_SECONDS;
  const isActive = state.status === 'running' || state.status === 'final';
  const isAlert = state.status === 'final' || state.status === 'timeup';

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a08',
      color: '#f0ece4',
      fontFamily: '"DM Sans", sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '0 32px',
    }}>

      {/* Header */}
      <div style={{
        width: '100%',
        maxWidth: 900,
        paddingTop: 40,
        paddingBottom: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(240,165,0,0.1)',
      }}>
        <img
          src={logoSrc}
          alt="Luxar Unpluggd' — Curated Open Mic"
          style={{ height: 52, width: 'auto', objectFit: 'contain' }}
          draggable={false}
        />
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontFamily: '"Cinzel", serif',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.3em',
            color: 'rgba(240,165,0,0.5)',
            textTransform: 'uppercase',
          }}>
            Countdown Control
          </div>
          {/* Display connection */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 6,
            marginTop: 6,
          }}>
            <span style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: '#4ade80',
              display: 'inline-block',
              boxShadow: '0 0 6px #4ade80',
            }} />
            <span style={{
              fontSize: 10,
              letterSpacing: '0.2em',
              color: 'rgba(240,236,228,0.35)',
              textTransform: 'uppercase',
              fontWeight: 500,
            }}>
              Display Screen Connected
            </span>
          </div>
        </div>
      </div>

      {/* Main panel */}
      <div style={{
        width: '100%',
        maxWidth: 900,
        marginTop: 56,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 0,
      }}>

        {/* Status */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 20,
        }}>
          <span style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            backgroundColor: meta.color,
            display: 'inline-block',
            boxShadow: `0 0 8px ${meta.color}80`,
          }} />
          <span style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '0.25em',
            color: meta.color,
            textTransform: 'uppercase',
          }}>
            {meta.label}
          </span>
        </div>

        {/* Timer display */}
        <div style={{
          fontFamily: '"Cinzel", serif',
          fontSize: 'clamp(80px, 14vw, 180px)',
          fontWeight: 700,
          letterSpacing: '-0.01em',
          lineHeight: 1,
          color: isAlert ? '#c0392b' : '#f0ece4',
          transition: 'color 0.4s ease',
          textShadow: isAlert
            ? '0 0 40px rgba(192,57,43,0.3)'
            : '0 0 30px rgba(240,165,0,0.06)',
        }}>
          {formatTime(state.remaining)}
        </div>

        {/* Progress bar */}
        <div style={{
          width: '100%',
          height: 1,
          backgroundColor: 'rgba(240,165,0,0.08)',
          marginTop: 28,
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            left: 0, top: 0,
            height: '100%',
            width: `${progress * 100}%`,
            backgroundColor: isAlert ? '#8b1a1a' : 'rgba(240,165,0,0.5)',
            transition: 'width 0.9s linear, background-color 0.6s ease',
          }} />
        </div>

        {/* Controls */}
        <div style={{
          marginTop: 56,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          width: '100%',
        }}>
          {/* START */}
          <button
            onClick={startTimer}
            disabled={isActive}
            style={{
              width: '100%',
              maxWidth: 480,
              padding: '22px 0',
              backgroundColor: isActive ? 'rgba(240,165,0,0.06)' : '#f0a500',
              color: isActive ? 'rgba(240,165,0,0.3)' : '#0a0a08',
              border: isActive ? '1px solid rgba(240,165,0,0.15)' : '1px solid #f0a500',
              fontFamily: '"Cinzel", serif',
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              cursor: isActive ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              borderRadius: 0,
              outline: 'none',
            }}
            onMouseEnter={e => {
              if (!isActive) (e.target as HTMLButtonElement).style.backgroundColor = '#ffc107';
            }}
            onMouseLeave={e => {
              if (!isActive) (e.target as HTMLButtonElement).style.backgroundColor = '#f0a500';
            }}
          >
            {state.status === 'paused' ? 'Resume Timer' : 'Start Timer'}
          </button>

          <div style={{ display: 'flex', gap: 12, width: '100%', maxWidth: 480 }}>
            {/* PAUSE */}
            <button
              onClick={pauseTimer}
              disabled={!isActive}
              style={{
                flex: 1,
                padding: '16px 0',
                backgroundColor: 'transparent',
                color: !isActive ? 'rgba(240,236,228,0.15)' : 'rgba(240,236,228,0.6)',
                border: `1px solid ${!isActive ? 'rgba(240,236,228,0.08)' : 'rgba(240,236,228,0.2)'}`,
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                cursor: !isActive ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s ease',
                borderRadius: 0,
                outline: 'none',
              }}
              onMouseEnter={e => {
                if (isActive) (e.target as HTMLButtonElement).style.borderColor = 'rgba(240,236,228,0.4)';
              }}
              onMouseLeave={e => {
                if (isActive) (e.target as HTMLButtonElement).style.borderColor = 'rgba(240,236,228,0.2)';
              }}
            >
              Pause
            </button>

            {/* RESET */}
            <button
              onClick={resetTimer}
              style={{
                flex: 1,
                padding: '16px 0',
                backgroundColor: 'transparent',
                color: 'rgba(240,236,228,0.4)',
                border: '1px solid rgba(240,236,228,0.1)',
                fontFamily: '"DM Sans", sans-serif',
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                borderRadius: 0,
                outline: 'none',
              }}
              onMouseEnter={e => {
                (e.target as HTMLButtonElement).style.borderColor = 'rgba(192,57,43,0.5)';
                (e.target as HTMLButtonElement).style.color = '#c0392b';
              }}
              onMouseLeave={e => {
                (e.target as HTMLButtonElement).style.borderColor = 'rgba(240,236,228,0.1)';
                (e.target as HTMLButtonElement).style.color = 'rgba(240,236,228,0.4)';
              }}
            >
              Reset
            </button>
          </div>
        </div>

        {/* Info row */}
        <div style={{
          marginTop: 48,
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: 480,
          paddingTop: 20,
          borderTop: '1px solid rgba(240,165,0,0.06)',
        }}>
          <span style={{
            fontSize: 10,
            letterSpacing: '0.18em',
            color: 'rgba(240,236,228,0.2)',
            textTransform: 'uppercase',
          }}>
            Duration: 5:00
          </span>
          <span style={{
            fontSize: 10,
            letterSpacing: '0.18em',
            color: 'rgba(240,236,228,0.2)',
            textTransform: 'uppercase',
          }}>
            Red Alert: {'≤'} 00:05
          </span>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        width: '100%',
        maxWidth: 900,
        paddingTop: 32,
        paddingBottom: 28,
        borderTop: '1px solid rgba(240,165,0,0.06)',
        textAlign: 'center',
      }}>
        <span style={{
          fontSize: 10,
          letterSpacing: '0.25em',
          color: 'rgba(240,236,228,0.15)',
          textTransform: 'uppercase',
          fontFamily: '"Cinzel", serif',
        }}>
          Private Operator Console&nbsp;&nbsp;—&nbsp;&nbsp;Not Visible on Display Screen
        </span>
      </div>
    </div>
  );
}
