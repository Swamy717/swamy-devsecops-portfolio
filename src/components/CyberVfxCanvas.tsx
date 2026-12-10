import { useEffect, useRef } from 'react';

interface CyberVfxCanvasProps {
  theme: 'dark' | 'light';
}

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  kind: 'blue' | 'cyan' | 'emerald';
}

interface DataPacket {
  fromIndex: number;
  toIndex: number;
  progress: number;
  speed: number;
  color: string;
}

interface AmbientCommand {
  text: string;
  x: number;
  y: number;
  vy: number;
  alpha: number;
}

const COMMAND_SNIPPETS = [
  'docker build -t primecart:latest .',
  'aws backup start-backup-job --resource ec2',
  'index=security EventCode=4625 | stats count by src_ip',
  'terraform plan -out=tfplan',
  'sysmon -i sysmonconfig-export.xml',
  'git push origin main --signed',
  'kubectl get pods --namespace=prod',
  'mitre-attack --tactic T1059.001',
];

export default function CyberVfxCanvas({ theme }: CyberVfxCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = 0;

    const mouse = { x: -9999, y: -9999, active: false };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nodeCount = Math.min(Math.max(Math.floor((width * height) / 26000), 28), 64);
    const kinds: Array<'blue' | 'cyan' | 'emerald'> = ['blue', 'cyan', 'emerald'];

    const nodes: NodeParticle[] = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: 1.4 + (idx % 3) * 0.65,
      kind: kinds[idx % kinds.length],
    }));

    const packets: DataPacket[] = [];

    const commands: AmbientCommand[] = COMMAND_SNIPPETS.map((text, idx) => ({
      text,
      x: ((idx * 17 + 7) % 86) * (width / 100),
      y: (idx / COMMAND_SNIPPETS.length) * height,
      vy: -0.18 - (idx % 3) * 0.06,
      alpha: 0.055 + (idx % 2) * 0.025,
    }));

    let shieldRotation = 0;

    const handlePointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    const drawHexShield = (cx: number, cy: number, radius: number, angle: number, isDark: boolean) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        const px = Math.cos(a) * radius;
        const py = Math.sin(a) * radius;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = isDark ? 'rgba(6, 182, 212, 0.075)' : 'rgba(37, 99, 235, 0.065)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Inner shield ring
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.68, 0, Math.PI * 1.4);
      ctx.strokeStyle = isDark ? 'rgba(16, 185, 129, 0.08)' : 'rgba(6, 182, 212, 0.07)';
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = () => {
      const isDark = theme === 'dark';
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle architectural cloud infrastructure grid
      const gridSize = 72;
      ctx.beginPath();
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.032)' : 'rgba(15, 23, 42, 0.035)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. Ambient cybersecurity shield telemetry geometry (top-right & bottom-left anchors)
      drawHexShield(width * 0.84, height * 0.24, Math.min(width, height) * 0.22, shieldRotation, isDark);
      drawHexShield(width * 0.84, height * 0.24, Math.min(width, height) * 0.14, -shieldRotation * 1.35, isDark);
      drawHexShield(width * 0.14, height * 0.78, Math.min(width, height) * 0.18, -shieldRotation * 0.8, isDark);

      // 3. Whisper-quiet drifting terminal commands (background film feel)
      ctx.font = '11px "JetBrains Mono", monospace';
      for (const cmd of commands) {
        if (!prefersReducedMotion) {
          cmd.y += cmd.vy;
          if (cmd.y < -20) {
            cmd.y = height + 24;
            cmd.x = Math.random() * Math.max(width - 280, 120);
          }
        }
        ctx.fillStyle = isDark
          ? `rgba(148, 163, 184, ${cmd.alpha})`
          : `rgba(30, 41, 59, ${cmd.alpha * 0.8})`;
        ctx.fillText(cmd.text, cmd.x, cmd.y);
      }

      // 4. Interactive digital network topology nodes + edges
      const maxLinkDist = 155;
      const mouseRadius = 185;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 18 && dist < mouseRadius) {
              n.x += (dx / dist) * 0.32;
              n.y += (dy / dist) * 0.32;
            }
          }
        }
      }

      // Draw network edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const opacity = (1 - dist / maxLinkDist) * (isDark ? 0.19 : 0.12);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isDark
              ? `rgba(56, 189, 248, ${opacity})`
              : `rgba(37, 99, 235, ${opacity})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();

            // Occasionally spawn a luminous data packet traveling along the link
            if (!prefersReducedMotion && packets.length < 14 && Math.random() < 0.0014) {
              packets.push({
                fromIndex: i,
                toIndex: j,
                progress: 0,
                speed: 0.012 + Math.random() * 0.012,
                color: Math.random() > 0.35 ? '#06b6d4' : '#10b981',
              });
            }
          }
        }
      }

      // Draw pointer interaction links
      if (mouse.active) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dist = Math.hypot(mouse.x - n.x, mouse.y - n.y);
          if (dist < mouseRadius) {
            const opacity = (1 - dist / mouseRadius) * (isDark ? 0.28 : 0.18);
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = isDark
              ? `rgba(16, 185, 129, ${opacity})`
              : `rgba(6, 182, 212, ${opacity})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw animated data packets
      for (let p = packets.length - 1; p >= 0; p--) {
        const pkt = packets[p];
        pkt.progress += pkt.speed;
        const from = nodes[pkt.fromIndex];
        const to = nodes[pkt.toIndex];
        if (!from || !to || pkt.progress >= 1) {
          packets.splice(p, 1);
          continue;
        }
        const px = from.x + (to.x - from.x) * pkt.progress;
        const py = from.y + (to.y - from.y) * pkt.progress;
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = pkt.color;
        ctx.fill();
      }

      // Draw nodes
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        if (n.kind === 'emerald') {
          ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.58)' : 'rgba(5, 150, 105, 0.45)';
        } else if (n.kind === 'cyan') {
          ctx.fillStyle = isDark ? 'rgba(6, 182, 212, 0.58)' : 'rgba(8, 145, 178, 0.42)';
        } else {
          ctx.fillStyle = isDark ? 'rgba(59, 130, 246, 0.62)' : 'rgba(37, 99, 235, 0.42)';
        }
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        shieldRotation += 0.0012;
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle atmospheric radial mesh */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle at 18% 12%, rgba(37, 99, 235, 0.14), transparent 44%), radial-gradient(circle at 82% 24%, rgba(6, 182, 212, 0.11), transparent 40%), radial-gradient(circle at 52% 92%, rgba(16, 185, 129, 0.08), transparent 42%)'
              : 'radial-gradient(circle at 18% 12%, rgba(37, 99, 235, 0.08), transparent 46%), radial-gradient(circle at 82% 24%, rgba(6, 182, 212, 0.07), transparent 42%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
