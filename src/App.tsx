import { useEffect, useRef, useState } from 'react';
import logoSrc from '@/imports/luxar-unpluggd-logo.png';
import {
  readState,
  startTimer,
  pauseTimer,
  resetTimer,
  tickTimer,
  defaultState,
  TimerState,
  TOTAL_SECONDS,
} from './timerStore';

function formatTime(secs: number) {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

type ColorZone = 'ivory' | 'gold' | 'red';

function getZone(remaining: number): ColorZone {
  if (remaining <= 5) return 'red';
  if (remaining <= 120) return 'gold';
  return 'ivory';
}

function timerColor(zone: ColorZone, flashOn: boolean): string {
  if (zone === 'red') return flashOn ? '#f5ede0' : '#c0271f';
  if (zone === 'gold') return '#f0a500';
  return '#f0ece4';
}

function timerGlow(zone: ColorZone, flashOn: boolean): string {
  if (zone === 'red') {
    return flashOn
      ? '0 0 90px rgba(245,237,224,0.18), 0 0 30px rgba(245,237,224,0.08)'
      : '0 0 100px rgba(192,39,31,0.55), 0 0 40px rgba(192,39,31,0.3)';
  }

  if (zone === 'gold') {
    return '0 0 70px rgba(240,165,0,0.28), 0 0 120px rgba(240,165,0,0.1)';
  }

  return '0 0 40px rgba(240,236,228,0.05)';
}

function bgFlash(zone: ColorZone, flashOn: boolean): string {
  if (zone === 'red' && flashOn) return '#3d0806';
  return '#0a0a08';
}

export default function App() {
  const [state, setState] = useState<TimerState>(() => readState());
  const [flashOn, setFlashOn] = useState(false);
  const [bleedClass, setBleedClass] = useState('');

  const prevZoneRef = useRef<ColorZone>(getZone(readState().remaining));
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const flashRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const bleedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    tickRef.current = setInterval(() => {
      const s = tickTimer();
      setState({ ...s });
    }, 200);

    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
    };
  }, []);

  useEffect(() => {
    const zone = getZone(state.remaining);

    if (zone !== prevZoneRef.current) {
      prevZoneRef.current = zone;

      const cls = zone === 'red' ? 'bleed-red' : 'bleed-gold';

      setBleedClass('');

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setBleedClass(cls);

          if (bleedTimerRef.current) {
            clearTimeout(bleedTimerRef.current);
          }

          bleedTimerRef.current = setTimeout(
            () => setBleedClass(''),
            zone === 'red' ? 1900 : 2500,
          );
        });
      });
    }
  }, [state.remaining]);

  useEffect(() => {
    if (flashRef.current) clearInterval(flashRef.current);

    setFlashOn(false);

    if (state.status === 'final' || state.status === 'timeup') {
      flashRef.current = setInterval(() => {
        setFlashOn((v) => !v);
      }, 550);
    }

    return () => {
      if (flashRef.current) clearInterval(flashRef.current);
    };
  }, [state.status]);

  const isRunning =
    state.status === 'running' || state.status === 'final';

  const isAlert =
    state.status === 'final' || state.status === 'timeup';

  const showCountdown =
    isRunning ||
    state.status === 'timeup' ||
    state.status === 'paused';

  const progress = state.remaining / TOTAL_SECONDS;
  const zone = getZone(state.remaining);
  const tColor = timerColor(zone, flashOn);
  const tGlow = timerGlow(zone, flashOn);
  const bg = bgFlash(zone, flashOn);

  function handleScreenTap() {
    if (state.status === 'timeup') {
      resetTimer();
      setState(readState());
      prevZoneRef.current = 'ivory';
      return;
    }

    if (isRunning) {
      pauseTimer();
      setState(readState());
    } else if (state.status === 'paused') {
      startTimer();
      setState(readState());
    }
  }

  function handleStart() {
    startTimer();
    setState(readState());
  }

  function handleReset() {
    resetTimer();
    setState(defaultState());
    setFlashOn(false);
    prevZoneRef.current = 'ivory';
  }

  if (showCountdown) {
    return (
      <div
        onClick={handleScreenTap}
        style={{
          width: '100vw',
          height: '100vh',
          backgroundColor: bg,
          transition: isAlert
            ? 'background-color 0.52s ease-in-out'
            : 'background-color 1.4s ease',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          overflow: 'hidden',
          cursor: 'none',
          userSelect: 'none',
        }}
      >
        <div style={{ paddingTop: '4.5vh' }}>
          <img
            src={logoSrc}
            alt="Luxar Unpluggd' — Curated Open Mic"
            style={{
              height: 'clamp(56px, 8.5vh, 100px)',
              width: 'auto',
              objectFit: 'contain',
              opacity: isAlert ? (flashOn ? 0.85 : 0.4) : 1,
              transition: 'opacity 0.52s ease',
            }}
            draggable={false}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2vh',
          }}
        >
          {state.status === 'timeup' ? (
            <div
              style={{
                fontFamily: '"Cinzel", serif',
                fontSize: 'clamp(60px, 11vw, 160px)',
                fontWeight: 700,
                letterSpacing: '0.06em',
                lineHeight: 1,
                color: flashOn ? '#f5ede0' : '#c0271f',
                textShadow: flashOn
                  ? '0 0 60px rgba(245,237,224,0.15)'
                  : '0 0 100px rgba(192,39,31,0.55)',
                transition:
                  'color 0.5s ease, text-shadow 0.5s ease',
                textTransform: 'uppercase',
                textAlign: 'center',
              }}
            >
              Time Is Up
            </div>
          ) : (
            <div
              className={bleedClass}
              style={{
                fontFamily: '"Cinzel", serif',
                fontSize: 'clamp(100px, 20vw, 300px)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: tColor,
                textShadow: tGlow,
                transition: isAlert
                  ? 'color 0.5s ease, text-shadow 0.5s ease'
                  : 'color 2.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), text-shadow 2.8s ease',
              }}
            >
              {formatTime(state.remaining)}
            </div>
          )}

          <div
            style={{
              fontFamily: '"Cinzel", serif',
              fontSize: 'clamp(11px, 1.4vw, 18px)',
              fontWeight: 400,
              letterSpacing: '0.38em',
              textTransform: 'uppercase',
              color: isAlert
                ? flashOn
                  ? 'rgba(245,237,224,0.45)'
                  : 'rgba(192,39,31,0.5)'
                : zone === 'gold'
                  ? 'rgba(240,165,0,0.55)'
                  : 'rgba(240,236,228,0.3)',
              transition: 'color 2.5s ease',
            }}
          >
            {state.status === 'timeup'
              ? 'Tap to Reset'
              : state.status === 'paused'
                ? 'Paused — Tap to Resume'
                : 'The Moment Is Yours'}
          </div>

          {state.status !== 'timeup' && (
            <div
              style={{
                width: 'clamp(180px, 28vw, 440px)',
                height: '1px',
                backgroundColor: 'rgba(255,255,255,0.04)',
                marginTop: '1.5vh',
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  height: '100%',
                  width: `${progress * 100}%`,
                  backgroundColor:
                    zone === 'red' ? '#8b1a1a' : tColor,
                  opacity: 0.65,
                  transition:
                    'width 0.8s linear, background-color 2.5s ease',
                }}
              />
            </div>
          )}
        </div>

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
              fontSize: 'clamp(8px, 0.8vw, 11px)',
              fontWeight: 400,
              letterSpacing: '0.3em',
              color:
                zone === 'red'
                  ? flashOn
                    ? 'rgba(245,237,224,0.15)'
                    : 'rgba(192,39,31,0.25)'
                  : 'rgba(240,165,0,0.15)',
              transition: 'color 2s ease',
            }}
          >
            LUXAR UNPLUGGD' · LIVE SESSION TIMER
          </div>

          <div
            style={{
              fontFamily: '"DM Sans", sans-serif',
              fontSize: 'clamp(7px, 0.65vw, 10px)',
              fontWeight: 500,
              letterSpacing: '0.22em',
              color: 'rgba(240,236,228,0.4)',
            }}
          >
            DESIGNED & DEVELOPED BY ATHARVA KAVISHWAR
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: '100vw',
        minHeight: '100vh',
        backgroundColor: '#0a0a08',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontFamily: '"DM Sans", sans-serif',
        cursor: 'default',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 860,
          padding: '36px 32px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(240,165,0,0.08)',
        }}
      >
        <img
          src={logoSrc}
          alt="Luxar Unpluggd' — Curated Open Mic"
          style={{
            height: 52,
            width: 'auto',
            objectFit: 'contain',
          }}
          draggable={false}
        />

        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              fontFamily: '"Cinzel", serif',
              fontSize: 10,
              letterSpacing: '0.3em',
              color: 'rgba(240,165,0,0.45)',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            Countdown Control
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: 6,
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: '50%',
                backgroundColor: '#4ade80',
                boxShadow: '0 0 5px #4ade80',
                display: 'inline-block',
              }}
            />

            <span
              style={{
                fontSize: 9,
                letterSpacing: '0.2em',
                color: 'rgba(240,236,228,0.25)',
                textTransform: 'uppercase',
              }}
            >
              System Ready
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          width: '100%',
          maxWidth: 860,
          padding: '0 32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: 52,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 18,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: 'rgba(240,236,228,0.3)',
              display: 'inline-block',
            }}
          />

          <span
            style={{
              fontSize: 10,
              letterSpacing: '0.25em',
              color: 'rgba(240,236,228,0.3)',
              textTransform: 'uppercase',
              fontWeight: 500,
            }}
          >
            Ready to Begin
          </span>
        </div>

        <div
          style={{
            fontFamily: '"Cinzel", serif',
            fontSize: 'clamp(72px, 13vw, 164px)',
            fontWeight: 700,
            letterSpacing: '-0.01em',
            lineHeight: 1,
            color: '#f0ece4',
          }}
        >
          {formatTime(state.remaining)}
        </div>

        <div
          style={{
            width: '100%',
            maxWidth: 480,
            height: '1px',
            backgroundColor: 'rgba(240,165,0,0.07)',
            marginTop: 24,
          }}
        />

        <div
          style={{
            marginTop: 52,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            width: '100%',
            maxWidth: 480,
          }}
        >
          <button
            onClick={handleStart}
            style={{
              width: '100%',
              padding: '22px 0',
              backgroundColor: '#f0a500',
              color: '#0a0a08',
              border: 'none',
              fontFamily: '"Cinzel", serif',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'background-color 0.15s ease',
              outline: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#ffc107';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#f0a500';
            }}
          >
            Start Timer
          </button>
        </div>

        <div
          style={{
            marginTop: 44,
            display: 'flex',
            gap: 28,
            paddingTop: 18,
            borderTop: '1px solid rgba(240,165,0,0.05)',
            width: '100%',
            maxWidth: 480,
          }}
        >
          {[
            { color: '#f0ece4', label: '5:00 – 2:01' },
            { color: '#f0a500', label: '2:00 – 0:06' },
            { color: '#c0271f', label: '0:05 – 0:00' },
          ].map(({ color, label }) => (
            <div
              key={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: color,
                  display: 'inline-block',
                  flexShrink: 0,
                }}
              />

              <span
                style={{
                  fontSize: 9,
                  letterSpacing: '0.15em',
                  color: 'rgba(240,236,228,0.2)',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: 64,
          paddingBottom: 28,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          textAlign: 'center',
          textTransform: 'uppercase',
        }}
      >
        <div
          style={{
            fontFamily: '"Cinzel", serif',
            fontSize: 9,
            letterSpacing: '0.28em',
            color: 'rgba(240,165,0,0.12)',
          }}
        >
          Private Operator Console — Not Visible on Display Screen
        </div>

        <div
          style={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: 8,
            fontWeight: 500,
            letterSpacing: '0.22em',
            color: 'rgba(240,236,228,0.28)',
          }}
        >
          DESIGNED & DEVELOPED BY ATHARVA KAVISHWAR
        </div>
      </div>
    </div>
  );
}