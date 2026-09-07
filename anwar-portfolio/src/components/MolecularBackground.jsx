import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useTheme } from '../hooks/useTheme';

/** One small molecule: atom offsets (local px) + the bonds between them. */
function buildMolecule(rnd) {
  const kind = ['ring', 'ring', 'star', 'chain', 'tri'][(rnd() * 5) | 0];
  const atoms = [];
  const bonds = [];
  const R = 24 + rnd() * 34;

  if (kind === 'ring') {
    const n = rnd() > 0.5 ? 6 : 5;
    for (let i = 0; i < n; i += 1) {
      const a = (i / n) * Math.PI * 2;
      atoms.push([Math.cos(a) * R, Math.sin(a) * R]);
      bonds.push([i, (i + 1) % n]);
    }
    if (rnd() > 0.6) bonds.push([0, (n / 2) | 0]);
  } else if (kind === 'chain') {
    const n = 4 + ((rnd() * 3) | 0);
    for (let i = 0; i < n; i += 1) {
      atoms.push([(i - (n - 1) / 2) * R * 0.9, ((i % 2) - 0.5) * R * 0.7]);
      if (i > 0) bonds.push([i - 1, i]);
    }
  } else {
    const n = kind === 'tri' ? 3 : 4 + ((rnd() * 2) | 0);
    atoms.push([0, 0]);
    for (let i = 0; i < n; i += 1) {
      const a = (i / n) * Math.PI * 2 + rnd() * 0.6;
      atoms.push([Math.cos(a) * R, Math.sin(a) * R]);
      bonds.push([0, i + 1]);
    }
    if (n >= 4 && rnd() > 0.5) bonds.push([1, 3]);
  }
  return { atoms, bonds };
}

/**
 * Full-page animated molecular field — a fixed layer behind all content.
 * Floating / slowly rotating molecule clusters with glowing nodes + bonds,
 * pointer and scroll parallax. Drawn on a 2D canvas (works everywhere, incl.
 * sandboxed webviews with WebGL disabled), theme-aware, ~30fps on mobile,
 * paused while the tab is hidden, one static frame under reduced-motion.
 */
export default function MolecularBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const COUNT = isMobile ? 7 : 13;
    const DPR = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    const rnd = Math.random;

    let W = 0;
    let H = 0;

    const clusters = [];
    for (let i = 0; i < COUNT; i += 1) {
      const { atoms, bonds } = buildMolecule(rnd);
      clusters.push({
        atoms,
        bonds,
        fx: rnd(),
        fy: rnd(),
        depth: 0.35 + rnd() * 0.65,
        rot: rnd() * Math.PI * 2,
        rotSpeed: (rnd() - 0.5) * 0.18,
        phase: rnd() * Math.PI * 2,
        floatAmp: 10 + rnd() * 24,
        scale: 0.8 + rnd() * 0.7,
      });
    }

    const resize = () => {
      W = canvas.clientWidth || window.innerWidth;
      H = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };
    resize();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollN = 0;
    const glow = { pulse: 0.85 };

    const onPointer = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollN = max > 0 ? window.scrollY / max - 0.5 : 0;
    };
    onScroll();

    const draw = (t) => {
      const dark = themeRef.current === 'dark';
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      const nodeRGB = dark ? '150, 165, 255' : '79, 70, 229';
      const bondRGB = dark ? '120, 132, 255' : '99, 102, 241';
      const p = glow.pulse;

      for (let i = 0; i < clusters.length; i += 1) {
        const c = clusters[i];
        c.rot += c.rotSpeed * 0.016;

        const cx =
          c.fx * W +
          Math.sin(t * 0.00018 + c.phase) * c.floatAmp +
          pointer.x * 28 * c.depth;
        const cy =
          c.fy * H +
          Math.cos(t * 0.00015 + c.phase) * c.floatAmp -
          scrollN * 130 * c.depth +
          pointer.y * 22 * c.depth;

        const s = c.scale * (0.55 + c.depth * 0.75);
        const cos = Math.cos(c.rot);
        const sin = Math.sin(c.rot);
        const pts = c.atoms.map(([ax, ay]) => [
          cx + (ax * cos - ay * sin) * s,
          cy + (ax * sin + ay * cos) * s,
        ]);

        const flick = 0.72 + 0.28 * Math.sin(t * 0.0016 + c.phase);
        const alpha = c.depth * p * flick;

        // bonds
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(${bondRGB}, ${(dark ? 0.5 : 0.3) * alpha})`;
        ctx.beginPath();
        for (let b = 0; b < c.bonds.length; b += 1) {
          const [ia, ib] = c.bonds[b];
          ctx.moveTo(pts[ia][0], pts[ia][1]);
          ctx.lineTo(pts[ib][0], pts[ib][1]);
        }
        ctx.stroke();

        // nodes (soft glow)
        const r = (dark ? 2.4 : 2.1) + c.depth * 2.4;
        for (let n = 0; n < pts.length; n += 1) {
          const [x, y] = pts[n];
          const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
          g.addColorStop(0, `rgba(${nodeRGB}, ${(dark ? 0.95 : 0.72) * alpha})`);
          g.addColorStop(0.4, `rgba(${nodeRGB}, ${(dark ? 0.38 : 0.3) * alpha})`);
          g.addColorStop(1, `rgba(${nodeRGB}, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalCompositeOperation = 'source-over';
    };

    // --- Reduced motion: one static frame -----------------------------
    if (prefersReducedMotion) {
      draw(0);
      const onResizeStatic = () => {
        resize();
        draw(0);
      };
      window.addEventListener('resize', onResizeStatic);
      return () => window.removeEventListener('resize', onResizeStatic);
    }

    // --- Animated ----------------------------------------------------
    window.addEventListener('pointermove', onPointer);
    window.addEventListener('scroll', onScroll, { passive: true });

    let rzt = 0;
    const onResize = () => {
      cancelAnimationFrame(rzt);
      rzt = requestAnimationFrame(resize);
    };
    window.addEventListener('resize', onResize);

    // GSAP drives the shared "breathing" glow.
    const pulseTween = gsap.to(glow, {
      pulse: 1.2,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    let raf = 0;
    let running = true;
    let last = performance.now();
    const interval = isMobile ? 1000 / 30 : 1000 / 60;

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = now - last;
      if (dt < interval) return;
      last = now - (dt % interval);
      draw(now);
    };
    raf = requestAnimationFrame(loop);

    const onVisibility = () => {
      if (document.hidden && running) {
        running = false;
        cancelAnimationFrame(raf);
        pulseTween.pause();
      } else if (!document.hidden && !running) {
        running = true;
        last = performance.now();
        pulseTween.resume();
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(rzt);
      pulseTween.kill();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
