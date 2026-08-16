import { useEffect, useRef, type CSSProperties } from 'react';
import './Waves.css';

/**
 * Waves — React Bits (variante JS-CSS), portado para TypeScript.
 * Fonte: https://reactbits.dev/backgrounds/waves
 *
 * Diferenças em relação ao registry:
 * - Tipagem completa (o projeto é TS strict).
 * - `console.log` de montagem removido.
 * - Escala por devicePixelRatio (o original renderiza borrado em telas retina).
 * - Loop pausado quando o elemento sai da viewport ou a aba fica em segundo plano.
 * - `prefers-reduced-motion`: desenha um único quadro estático e não inicia o loop.
 * - `touchmove` registrado como passivo (o handler não chama preventDefault).
 * - Pseudo-elemento `.waves::before` descartado: o CSS original era inválido
 *   (`calc(var(-0.5rem) …)`) e pintava um ponto fixo `#160000` que não combina
 *   com nenhum dos dois temas.
 */

class Grad {
  constructor(
    public x: number,
    public y: number,
    public z: number,
  ) {}

  dot2(x: number, y: number): number {
    return this.x * x + this.y * y;
  }
}

class Noise {
  private grad3: Grad[];
  private p: number[];
  private perm: number[];
  private gradP: Grad[];

  constructor(seed = 0) {
    this.grad3 = [
      new Grad(1, 1, 0),
      new Grad(-1, 1, 0),
      new Grad(1, -1, 0),
      new Grad(-1, -1, 0),
      new Grad(1, 0, 1),
      new Grad(-1, 0, 1),
      new Grad(1, 0, -1),
      new Grad(-1, 0, -1),
      new Grad(0, 1, 1),
      new Grad(0, -1, 1),
      new Grad(0, 1, -1),
      new Grad(0, -1, -1),
    ];
    this.p = [
      151, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194, 233, 7, 225, 140, 36, 103,
      30, 69, 142, 8, 99, 37, 240, 21, 10, 23, 190, 6, 148, 247, 120, 234, 75, 0, 26, 197,
      62, 94, 252, 219, 203, 117, 35, 11, 32, 57, 177, 33, 88, 237, 149, 56, 87, 174, 20,
      125, 136, 171, 168, 68, 175, 74, 165, 71, 134, 139, 48, 27, 166, 77, 146, 158, 231,
      83, 111, 229, 122, 60, 211, 133, 230, 220, 105, 92, 41, 55, 46, 245, 40, 244, 102,
      143, 54, 65, 25, 63, 161, 1, 216, 80, 73, 209, 76, 132, 187, 208, 89, 18, 169, 200,
      196, 135, 130, 116, 188, 159, 86, 164, 100, 109, 198, 173, 186, 3, 64, 52, 217, 226,
      250, 124, 123, 5, 202, 38, 147, 118, 126, 255, 82, 85, 212, 207, 206, 59, 227, 47,
      16, 58, 17, 182, 189, 28, 42, 223, 183, 170, 213, 119, 248, 152, 2, 44, 154, 163, 70,
      221, 153, 101, 155, 167, 43, 172, 9, 129, 22, 39, 253, 19, 98, 108, 110, 79, 113,
      224, 232, 178, 185, 112, 104, 218, 246, 97, 228, 251, 34, 242, 193, 238, 210, 144,
      12, 191, 179, 162, 241, 81, 51, 145, 235, 249, 14, 239, 107, 49, 192, 214, 31, 181,
      199, 106, 157, 184, 84, 204, 176, 115, 121, 50, 45, 127, 4, 150, 254, 138, 236, 205,
      93, 222, 114, 67, 29, 24, 72, 243, 141, 128, 195, 78, 66, 215, 61, 156, 180,
    ];
    this.perm = new Array<number>(512);
    this.gradP = new Array<Grad>(512);
    this.seed(seed);
  }

  seed(seed: number): void {
    if (seed > 0 && seed < 1) seed *= 65536;
    seed = Math.floor(seed);
    if (seed < 256) seed |= seed << 8;

    for (let i = 0; i < 256; i++) {
      const v = i & 1 ? this.p[i] ^ (seed & 255) : this.p[i] ^ ((seed >> 8) & 255);
      this.perm[i] = this.perm[i + 256] = v;
      this.gradP[i] = this.gradP[i + 256] = this.grad3[v % 12];
    }
  }

  private fade(t: number): number {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  private lerp(a: number, b: number, t: number): number {
    return (1 - t) * a + t * b;
  }

  perlin2(x: number, y: number): number {
    let X = Math.floor(x);
    let Y = Math.floor(y);
    x -= X;
    y -= Y;
    X &= 255;
    Y &= 255;

    const n00 = this.gradP[X + this.perm[Y]].dot2(x, y);
    const n01 = this.gradP[X + this.perm[Y + 1]].dot2(x, y - 1);
    const n10 = this.gradP[X + 1 + this.perm[Y]].dot2(x - 1, y);
    const n11 = this.gradP[X + 1 + this.perm[Y + 1]].dot2(x - 1, y - 1);
    const u = this.fade(x);

    return this.lerp(this.lerp(n00, n10, u), this.lerp(n01, n11, u), this.fade(y));
  }
}

type Point = {
  x: number;
  y: number;
  wave: { x: number; y: number };
  cursor: { x: number; y: number; vx: number; vy: number };
};

type Mouse = {
  x: number;
  y: number;
  lx: number;
  ly: number;
  sx: number;
  sy: number;
  v: number;
  vs: number;
  a: number;
  set: boolean;
};

export type WavesProps = {
  /** Cor do traço. Aceita qualquer cor CSS, inclusive rgba(). */
  lineColor?: string;
  /** Fundo do canvas. `transparent` deixa o fundo da página aparecer. */
  backgroundColor?: string;
  waveSpeedX?: number;
  waveSpeedY?: number;
  waveAmpX?: number;
  waveAmpY?: number;
  /** Distância horizontal entre linhas, em px. Menor = mais denso. */
  xGap?: number;
  /** Distância vertical entre pontos de cada linha, em px. */
  yGap?: number;
  friction?: number;
  tension?: number;
  maxCursorMove?: number;
  /** Espessura do traço em px de CSS. */
  lineWidth?: number;
  style?: CSSProperties;
  className?: string;
};

export default function Waves({
  lineColor = 'black',
  backgroundColor = 'transparent',
  waveSpeedX = 0.0125,
  waveSpeedY = 0.005,
  waveAmpX = 32,
  waveAmpY = 16,
  xGap = 10,
  yGap = 32,
  friction = 0.925,
  tension = 0.005,
  maxCursorMove = 100,
  lineWidth = 1,
  style,
  className = '',
}: WavesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /**
   * Configuração viva: o loop de animação lê daqui, então mudar uma prop
   * (por exemplo a cor ao trocar de tema) não reinicia a simulação.
   */
  const configRef = useRef({
    lineColor,
    waveSpeedX,
    waveSpeedY,
    waveAmpX,
    waveAmpY,
    friction,
    tension,
    maxCursorMove,
    xGap,
    yGap,
    lineWidth,
  });

  useEffect(() => {
    configRef.current = {
      lineColor,
      waveSpeedX,
      waveSpeedY,
      waveAmpX,
      waveAmpY,
      friction,
      tension,
      maxCursorMove,
      xGap,
      yGap,
      lineWidth,
    };
  }, [
    lineColor,
    waveSpeedX,
    waveSpeedY,
    waveAmpX,
    waveAmpY,
    friction,
    tension,
    maxCursorMove,
    xGap,
    yGap,
    lineWidth,
  ]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const bounding = { width: 0, height: 0, left: 0, top: 0 };
    const noise = new Noise(Math.random());
    let lines: Point[][] = [];
    let frameId: number | null = null;
    let visible = true;

    const mouse: Mouse = {
      x: -10,
      y: 0,
      lx: 0,
      ly: 0,
      sx: 0,
      sy: 0,
      v: 0,
      vs: 0,
      a: 0,
      set: false,
    };

    function setSize() {
      const rect = container!.getBoundingClientRect();
      bounding.width = rect.width;
      bounding.height = rect.height;
      bounding.left = rect.left;
      bounding.top = rect.top;

      // Renderiza na resolução do dispositivo e reduz por CSS — sem isso o
      // traço de 1px fica borrado em telas com devicePixelRatio > 1.
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(rect.width * dpr);
      canvas!.height = Math.round(rect.height * dpr);
      canvas!.style.width = `${rect.width}px`;
      canvas!.style.height = `${rect.height}px`;
      // Redefinir width/height zera o estado do contexto, então a escala vem depois.
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function setLines() {
      const { width, height } = bounding;
      const { xGap: gapX, yGap: gapY } = configRef.current;
      lines = [];

      const oWidth = width + 200;
      const oHeight = height + 30;
      const totalLines = Math.ceil(oWidth / gapX);
      const totalPoints = Math.ceil(oHeight / gapY);
      const xStart = (width - gapX * totalLines) / 2;
      const yStart = (height - gapY * totalPoints) / 2;

      for (let i = 0; i <= totalLines; i++) {
        const points: Point[] = [];
        for (let j = 0; j <= totalPoints; j++) {
          points.push({
            x: xStart + gapX * i,
            y: yStart + gapY * j,
            wave: { x: 0, y: 0 },
            cursor: { x: 0, y: 0, vx: 0, vy: 0 },
          });
        }
        lines.push(points);
      }
    }

    function movePoints(time: number) {
      const config = configRef.current;

      for (const points of lines) {
        for (const p of points) {
          const move =
            noise.perlin2(
              (p.x + time * config.waveSpeedX) * 0.002,
              (p.y + time * config.waveSpeedY) * 0.0015,
            ) * 12;
          p.wave.x = Math.cos(move) * config.waveAmpX;
          p.wave.y = Math.sin(move) * config.waveAmpY;

          const dx = p.x - mouse.sx;
          const dy = p.y - mouse.sy;
          const dist = Math.hypot(dx, dy);
          const l = Math.max(175, mouse.vs);

          if (dist < l) {
            const s = 1 - dist / l;
            const f = Math.cos(dist * 0.001) * s;
            p.cursor.vx += Math.cos(mouse.a) * f * l * mouse.vs * 0.00065;
            p.cursor.vy += Math.sin(mouse.a) * f * l * mouse.vs * 0.00065;
          }

          p.cursor.vx += (0 - p.cursor.x) * config.tension;
          p.cursor.vy += (0 - p.cursor.y) * config.tension;
          p.cursor.vx *= config.friction;
          p.cursor.vy *= config.friction;
          p.cursor.x += p.cursor.vx * 2;
          p.cursor.y += p.cursor.vy * 2;
          p.cursor.x = Math.min(
            config.maxCursorMove,
            Math.max(-config.maxCursorMove, p.cursor.x),
          );
          p.cursor.y = Math.min(
            config.maxCursorMove,
            Math.max(-config.maxCursorMove, p.cursor.y),
          );
        }
      }
    }

    function moved(point: Point, withCursor = true) {
      const x = point.x + point.wave.x + (withCursor ? point.cursor.x : 0);
      const y = point.y + point.wave.y + (withCursor ? point.cursor.y : 0);
      return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
    }

    function drawLines() {
      const { width, height } = bounding;
      const config = configRef.current;

      ctx!.clearRect(0, 0, width, height);
      ctx!.beginPath();
      ctx!.strokeStyle = config.lineColor;
      ctx!.lineWidth = config.lineWidth;

      for (const points of lines) {
        let p1 = moved(points[0], false);
        ctx!.moveTo(p1.x, p1.y);

        points.forEach((p, idx) => {
          const isLast = idx === points.length - 1;
          p1 = moved(p, !isLast);
          const p2 = moved(points[idx + 1] ?? points[points.length - 1], !isLast);
          ctx!.lineTo(p1.x, p1.y);
          if (isLast) ctx!.moveTo(p2.x, p2.y);
        });
      }

      ctx!.stroke();
    }

    function tick(t: number) {
      mouse.sx += (mouse.x - mouse.sx) * 0.1;
      mouse.sy += (mouse.y - mouse.sy) * 0.1;

      const dx = mouse.x - mouse.lx;
      const dy = mouse.y - mouse.ly;
      const d = Math.hypot(dx, dy);

      mouse.v = d;
      mouse.vs += (d - mouse.vs) * 0.1;
      mouse.vs = Math.min(100, mouse.vs);
      mouse.lx = mouse.x;
      mouse.ly = mouse.y;
      mouse.a = Math.atan2(dy, dx);

      movePoints(t);
      drawLines();
      frameId = requestAnimationFrame(tick);
    }

    function start() {
      if (reducedMotion || frameId !== null) return;
      frameId = requestAnimationFrame(tick);
    }

    function stop() {
      if (frameId === null) return;
      cancelAnimationFrame(frameId);
      frameId = null;
    }

    function updateMouse(x: number, y: number) {
      mouse.x = x - bounding.left;
      mouse.y = y - bounding.top;
      if (!mouse.set) {
        mouse.sx = mouse.x;
        mouse.sy = mouse.y;
        mouse.lx = mouse.x;
        mouse.ly = mouse.y;
        mouse.set = true;
      }
    }

    function onMouseMove(event: MouseEvent) {
      updateMouse(event.clientX, event.clientY);
    }

    function onTouchMove(event: TouchEvent) {
      const touch = event.touches[0];
      if (touch) updateMouse(touch.clientX, touch.clientY);
    }

    /** O topo do container muda com o scroll; sem isso o cursor "desalinha". */
    function onScroll() {
      const rect = container!.getBoundingClientRect();
      bounding.left = rect.left;
      bounding.top = rect.top;
    }

    function onVisibilityChange() {
      if (document.hidden) stop();
      else if (visible) start();
    }

    setSize();
    setLines();

    if (reducedMotion) {
      // Um único quadro: a textura permanece, sem animação contínua.
      movePoints(0);
      drawLines();
    }

    const resizeObserver = new ResizeObserver(() => {
      setSize();
      setLines();
      if (reducedMotion) {
        movePoints(0);
        drawLines();
      }
    });
    resizeObserver.observe(container);

    // Não gasta frames enquanto o hero está fora da tela.
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !document.hidden) start();
        else stop();
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(container);

    if (!reducedMotion) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', onVisibilityChange);
      start();
    }

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`waves ${className}`.trim()}
      style={{ backgroundColor, ...style }}
    >
      <canvas ref={canvasRef} className="waves-canvas" />
    </div>
  );
}
