import { useEffect, useRef } from "react";

// The canvas is tiny and CSS stretches and blurs it, which keeps it cheap
const WIDTH = 360;
const HEIGHT = 180;
const STRIPS = 170;
// Each strip is wide enough to overlap its neighbors, so you never see gaps
// or single strips moving. Only the ribbon as a whole appears to flow.
const STRIP_WIDTH = 9;
const SHADES = 64;

// Each ribbon: how low it hangs, how tall it is, and how fast it drifts
const RIBBONS = [
  { base: 0.5, height: 0.55, speed: 0.75, phase: 4.2, strength: 0.26 },
  { base: 0.68, height: 0.62, speed: 0.9, phase: 0, strength: 0.42 },
  { base: 0.92, height: 0.56, speed: 1, phase: 2.1, strength: 0.36 },
];

/**
 * One thin picture per color step, each fading from a bright bottom edge to
 * nothing at the top. The colors come from --aurora-1 to --aurora-4 in
 * index.css.
 */
function makeShades() {
  const styles = getComputedStyle(document.documentElement);
  const palette = document.createElement("canvas");
  palette.width = SHADES;
  palette.height = 1;
  const paint = palette.getContext("2d", { willReadFrequently: true });
  const blend = paint.createLinearGradient(0, 0, SHADES, 0);
  [1, 2, 3, 4].forEach((n) =>
    blend.addColorStop((n - 1) / 3, styles.getPropertyValue(`--aurora-${n}`)),
  );
  paint.fillStyle = blend;
  paint.fillRect(0, 0, SHADES, 1);
  const pixels = paint.getImageData(0, 0, SHADES, 1).data;

  return Array.from({ length: SHADES }, (_, i) => {
    const [r, g, b] = pixels.slice(i * 4, i * 4 + 3);
    const strip = document.createElement("canvas");
    strip.width = 1;
    strip.height = 64;
    const context = strip.getContext("2d");
    const fade = context.createLinearGradient(0, 0, 0, 64);
    fade.addColorStop(0, `rgb(${r} ${g} ${b} / 0)`);
    fade.addColorStop(0.5, `rgb(${r} ${g} ${b} / 0.28)`);
    fade.addColorStop(0.9, `rgb(${r} ${g} ${b} / 1)`);
    fade.addColorStop(1, `rgb(${r} ${g} ${b} / 0)`);
    context.fillStyle = fade;
    context.fillRect(0, 0, 1, 64);
    return strip;
  });
}

// Draws every ribbon as a row of overlapping strips. "flow" bends the position
// along the ribbon, and every wave below reads it. That makes the shape, height
// and light move together like one liquid instead of each on its own.
function drawAurora(context, shades, time) {
  const { sin } = Math;
  context.clearRect(0, 0, WIDTH, HEIGHT);

  for (const { base, height, speed, phase, strength } of RIBBONS) {
    const t = time * speed + phase * 10;

    for (let i = 0; i < STRIPS; i++) {
      const u = i / STRIPS;
      const flow =
        u +
        0.09 * sin(u * 4 - t * 0.21) +
        0.045 * sin(u * 9 - t * 0.33 + phase);
      const x = u * 1.3 - 0.15 + 0.07 * sin(flow * 7 - t * 0.24);
      const y =
        base +
        0.13 * sin(flow * 5 - t * 0.27 + phase) +
        0.035 * sin(flow * 11 - t * 0.38);
      const tall = height * (0.78 + 0.22 * sin(flow * 8 - t * 0.31));
      const rays =
        0.7 + 0.2 * sin(flow * 23 - t * 0.42) + 0.1 * sin(flow * 41 - t * 0.55);
      const ends = Math.min(1, u * 5, (1 - u) * 5);
      const shade = (x + 0.12 * sin(t * 0.13 + phase)) * (SHADES - 1);

      context.globalAlpha = strength * rays * ends;
      context.drawImage(
        shades[Math.max(0, Math.min(SHADES - 1, Math.round(shade)))],
        x * WIDTH,
        (y - tall) * HEIGHT,
        STRIP_WIDTH,
        tall * HEIGHT,
      );
    }
  }
}

/**
 * Animated northern lights behind the hero. Stops when off screen or in a
 * hidden tab. With reduced motion on, it draws one still picture.
 */
export default function Aurora() {
  const canvasRef = useRef(null);
  const timeRef = useRef(20);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shades = makeShades();
    let frame = 0;
    let last = 0;
    let onScreen = true;

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      // Capped so the ribbons don't jump after a hidden tab comes back
      timeRef.current += Math.min(now - last, 100) / 1000;
      last = now;
      drawAurora(context, shades, timeRef.current);
    };

    const update = () => {
      cancelAnimationFrame(frame);
      drawAurora(context, shades, timeRef.current);
      if (!reduceMotion.matches && onScreen) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const screenWatcher = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });

    screenWatcher.observe(canvas);
    reduceMotion.addEventListener("change", update);
    update();

    return () => {
      cancelAnimationFrame(frame);
      screenWatcher.disconnect();
      reduceMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    // Wider than the hero, so its blurred sides stay out of view
    <canvas
      ref={canvasRef}
      width={WIDTH}
      height={HEIGHT}
      aria-hidden="true"
      className="aurora absolute inset-y-0 -left-8 h-full w-[calc(100%+4rem)]"
    />
  );
}
