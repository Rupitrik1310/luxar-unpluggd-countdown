Create a fully functional premium web application for “LUXAR UNPLUGGD’ — Curated Open Mic”, using the uploaded Luxar Unpluggd’ logo as the exact brand reference.

This is a two-screen synchronized countdown timer system for a live open-mic studio.

CORE REQUIREMENT

Create two completely separate routes/screens:

/control — Private operator control console
/display — Public countdown display

The control console must never be visible on the public display screen. The display screen must contain no controls, buttons, settings, mouse interactions, or operator UI.

1. /display — PUBLIC COUNTDOWN DISPLAY

Design this for a large TV, projector, or studio screen.

Frame size: 1920 × 1080
Responsive: Must also scale beautifully to other screen sizes while preserving the cinematic 16:9 composition.

Visual direction

Create a premium, cinematic, minimal, luxurious live-performance experience.

Use the uploaded Luxar Unpluggd’ logo and preserve its brand identity.

Color palette
Primary background: near-black / pure black
Luxar accent: warm golden yellow/orange from the logo
Primary text: warm ivory / off-white
Alert state: deep cinematic red
Avoid excessive gradients, cards, glassmorphism, bright UI elements, or generic dashboard styling.
Layout

The screen should have a large amount of elegant negative space.

At the top center:

LUXAR UNPLUGGD’ logo
CURATED OPEN MIC

In the center:

A massive, elegant countdown timer:

05:00

The timer must be the main visual focus.

Below the timer:

THE MOMENT IS YOURS

Below that, use a very thin, subtle horizontal progress line or refined minimal countdown indicator.

At the bottom:

LUXAR UNPLUGGD’ · LIVE SESSION TIMER

The display must feel sophisticated and cinematic even when the timer is paused.

Display states

Create the following states:

READY

Timer displays:

05:00

Status:

READY TO BEGIN

RUNNING

Timer counts down from:

05:00 → 00:00

Use subtle, smooth transitions.

FINAL 5 SECONDS

At exactly:

00:05

the public display enters RED ALERT MODE.

The entire screen should flash rhythmically between:

near-black
deep cinematic crimson red

Do not use cheap or harsh neon flashing. The effect should feel like dramatic stage lighting or a controlled emergency performance cue.

The timer must remain extremely large and clearly visible.

The final sequence:

00:05
00:04
00:03
00:02
00:01

should continue flashing.

TIME UP

At:

00:00

display:

00:00

The red/black flashing must continue indefinitely until the operator presses RESET.

Optional text:

TIME IS UP

2. /control — PRIVATE OPERATOR CONSOLE

Create a separate premium control interface.

Frame size: 1440 × 1024

This screen is only for the Luxar team operating the countdown.

Visual direction

Dark, professional, premium production-console aesthetic.

Use:

Black background
Luxar gold accents
Warm ivory text
Subtle borders
Refined spacing
Strong typography
No clutter
Layout

Top:

Luxar Unpluggd’ branding.

Main heading:

COUNTDOWN CONTROL

Center card:

Large live timer:

05:00

Status indicator:

● READY TO BEGIN

Controls

Create:

START TIMER
PAUSE
RESET

The START button should be the strongest primary action.

PAUSE and RESET should be visually secondary.

Additional information

Display connection status:

● DISPLAY SCREEN CONNECTED

Bottom note:

PRIVATE OPERATOR CONSOLE — NOT VISIBLE ON DISPLAY SCREEN

This control console must never appear or overlay on the public display route.

FUNCTIONAL BEHAVIOR

Implement the prototype/application logic so that both screens share the same timer state.

The timer duration is exactly:

5 minutes / 300 seconds

START

When the operator presses START:

Countdown begins from 05:00
Public display begins immediately
Control screen updates in real time
PAUSE

When PAUSE is pressed:

Countdown freezes exactly at its current remaining time
Public display freezes
If paused during the final 5 seconds, the flashing animation also pauses
When resumed, countdown and flashing continue
RESET

When RESET is pressed:

Timer stops
Timer returns to 05:00
Red flashing immediately stops
Public display returns to normal black Luxar visual state
Status returns to READY TO BEGIN
IMPORTANT

The countdown should be based on a single shared timer state. Avoid visual drift between screens.

Create a working prototype with synchronized behavior where possible.

DESIGN PRINCIPLES

The final result should feel like:

Luxury editorial design × premium music studio × cinematic live performance × minimalist stage technology

Prioritize:

aesthetics
elegance
attention to micro-details
smooth transitions
generous negative space
premium typography
refined alignment
intentional animations

Do not make it look like a generic timer application, dashboard, productivity app, or standard stopwatch.

The public display should feel like a piece of the Luxar Unpluggd’ stage experience, while the control screen should feel like a professional backstage production system.

Important: Use the uploaded Luxar Unpluggd’ logo as the exact visual brand reference. Do not redesign or replace the logo.