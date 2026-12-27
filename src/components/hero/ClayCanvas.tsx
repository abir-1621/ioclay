'use client';

import { useEffect, useRef, useState } from 'react';
import { FRAG, VERT, stateAt, type Word } from './clay-shader';

type Props = {
  decode: Record<Word, string>;
  labels: { pause: string; play: string };
};

/**
 * Generative hero visual. Progressive enhancement over the static poster rendered by the server:
 *  - starts only after the page is idle, so it never competes with LCP
 *  - skipped for prefers-reduced-motion, Save-Data, low-memory devices and software renderers
 *  - pauses when off-screen or the tab is hidden; a visible control pauses it (WCAG 2.2.2)
 *  - adapts render resolution to keep frame times low
 */
export function ClayCanvas({ decode, labels }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const decodeRef = useRef<HTMLParagraphElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const kick = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    kick.current();
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (reduce.matches || nav.connection?.saveData || (nav.deviceMemory && nav.deviceMemory < 2)) return;

    let disposed = false;
    let cleanup = () => {};

    const start = () => {
      if (disposed) return;
      const gl = canvas.getContext('webgl', {
        antialias: false,
        alpha: false,
        depth: false,
        powerPreference: 'low-power',
        failIfMajorPerformanceCaveat: true,
      });
      if (!gl) return;
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
      if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) return;

      const compile = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
        return s;
      };
      let prog: WebGLProgram;
      try {
        prog = gl.createProgram()!;
        gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
        gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
      } catch {
        return;
      }
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const names = ['uRes', 'uTime', 'uMorph', 'uFlip', 'uA', 'uB', 'uMouse', 'uClay', 'uGlaze', 'uBg', 'uLight', 'uShift', 'uZoom'] as const;
      const U = Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(prog, n)])) as Record<
        (typeof names)[number],
        WebGLUniformLocation | null
      >;

      const hex = (v: string) => {
        const m = v.trim().match(/^#([0-9a-f]{6})$/i);
        const h = m?.[1] ?? '8e8983';
        return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
      };
      const lin = (c: number[]) => c.map((v) => Math.pow(v, 2.2));
      let colors = { bg: [0, 0, 0], clay: [0, 0, 0], glaze: [0, 0, 0], light: 0 };
      const readColors = () => {
        const cs = getComputedStyle(document.documentElement);
        colors = {
          bg: hex(cs.getPropertyValue('--bg')),
          clay: lin(hex(cs.getPropertyValue('--stone-500'))),
          glaze: lin(hex(cs.getPropertyValue('--cobalt-500'))),
          light: document.documentElement.getAttribute('data-theme') === 'light' ? 1 : 0,
        };
      };
      readColors();

      let scale = Math.min(devicePixelRatio || 1, 1.5) * 0.85;
      const resize = () => {
        canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
        canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
        gl.viewport(0, 0, canvas.width, canvas.height);
      };
      const layout = () => {
        const a = canvas.clientWidth / Math.max(1, canvas.clientHeight);
        const rtl = document.documentElement.dir === 'rtl' ? -1 : 1;
        return a > 1.15
          ? { shift: [rtl * Math.min(0.29 * a, 0.6), 0.02], zoom: 0.95 }
          : { shift: [0, 0.22], zoom: Math.max(0.42, Math.min(0.9, 0.92 * a)) };
      };

      let mouse = [0, 0];
      let target = [0, 0];
      const onMove = (e: PointerEvent) => {
        target = [(e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1];
      };
      if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', onMove, { passive: true });

      let clock = 0;
      let last = 0;
      let raf = 0;
      let visible = true;
      let avg = 16;
      let frames = 0;
      let lastWord: Word | null | undefined;

      const draw = () => {
        const st = stateAt(clock);
        const L = layout();
        gl.uniform2f(U.uRes, canvas.width, canvas.height);
        gl.uniform1f(U.uTime, clock);
        gl.uniform1f(U.uMorph, st.m);
        gl.uniform1f(U.uFlip, st.flip);
        gl.uniform2f(U.uA, st.A[0]!, st.A[1]!);
        gl.uniform2f(U.uB, st.B[0]!, st.B[1]!);
        gl.uniform2f(U.uMouse, mouse[0]!, mouse[1]!);
        gl.uniform3f(U.uClay, colors.clay[0]!, colors.clay[1]!, colors.clay[2]!);
        gl.uniform3f(U.uGlaze, colors.glaze[0]!, colors.glaze[1]!, colors.glaze[2]!);
        gl.uniform3f(U.uBg, colors.bg[0]!, colors.bg[1]!, colors.bg[2]!);
        gl.uniform1f(U.uLight, colors.light);
        gl.uniform2f(U.uShift, L.shift[0]!, L.shift[1]!);
        gl.uniform1f(U.uZoom, L.zoom);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (st.word !== lastWord && decodeRef.current) {
          lastWord = st.word;
          decodeRef.current.textContent = st.word ? decode[st.word] : '';
          decodeRef.current.style.opacity = st.word ? '1' : '0';
        }
      };
      const frame = (now: number) => {
        const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
        last = now;
        clock += dt;
        mouse = mouse.map((v, i) => v + (target[i]! - v) * 0.05);
        draw();
        avg = avg * 0.9 + dt * 1000 * 0.1;
        if (++frames % 30 === 0 && avg > 24 && scale > 0.45) {
          scale -= 0.1;
          resize();
        }
        raf = requestAnimationFrame(frame);
      };
      const update = () => {
        cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
        const run = visible && !pausedRef.current && !document.hidden && !reduce.matches;
        if (run) raf = requestAnimationFrame(frame);
        else draw();
      };
      kick.current = update;

      const io = new IntersectionObserver(([e]) => {
        visible = !!e?.isIntersecting;
        update();
      });
      io.observe(canvas);
      const onVis = () => update();
      const onResize = () => {
        resize();
        if (!raf) draw();
      };
      const onTheme = () => {
        readColors();
        if (!raf) draw();
      };
      document.addEventListener('visibilitychange', onVis);
      reduce.addEventListener('change', onVis);
      addEventListener('resize', onResize);
      addEventListener('ioclay:theme', onTheme);

      resize();
      draw();
      setReady(true);
      update();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        reduce.removeEventListener('change', onVis);
        removeEventListener('resize', onResize);
        removeEventListener('ioclay:theme', onTheme);
        removeEventListener('pointermove', onMove);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      };
    };

    // Wait for load + idle so the visual never delays first paint or interaction.
    const schedule = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
        .requestIdleCallback;
      if (ric) ric(start, { timeout: 2500 });
      else setTimeout(start, 600);
    };
    if (document.readyState === 'complete') schedule();
    else addEventListener('load', schedule, { once: true });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [decode]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 -z-10 h-full w-full transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
      />
      <p
        ref={decodeRef}
        aria-hidden="true"
        className="pointer-events-none absolute end-4 top-6 z-0 font-mono text-xs tracking-widest text-muted opacity-0 transition-opacity duration-500 sm:end-12"
      />
      {ready && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="absolute bottom-6 end-4 z-10 rounded-full border border-line bg-bg/70 px-3 py-1.5 text-xs text-muted backdrop-blur hover:text-fg sm:end-12"
        >
          {paused ? labels.play : labels.pause}
        </button>
      )}
    </>
  );
}
