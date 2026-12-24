"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";

interface HexCellData {
  id: string;
  title: string;
  text: string;
  stroke: string;
  fill: string;
  titleColor: string;
  width: number;
  height: number;
  cx: number;
  cy: number;
  floatDuration: string;
  floatDelay: string;
  parallaxX: number;
  parallaxY: number;
  titleClass: string;
  textClass: string;
}

// Disposition Desktop (1160 x 440)
const HEX_CELLS: HexCellData[] = [
  {
    id: "pointe-gauche",
    title: "Sans Barrière",
    text: "Ouvert même sans diplôme.",
    stroke: "#FACC15",
    fill: "#FEFCE8",
    titleColor: "#854D0E",
    width: 164,
    height: 142,
    cx: 82,
    cy: 128,
    floatDuration: "5.6s",
    floatDelay: "0.3s",
    parallaxX: 9,
    parallaxY: 7,
    titleClass: "text-xs",
    textClass: "text-[10px]",
  },
  {
    id: "aile-gauche",
    title: "Proximité",
    text: "Des postes locaux adaptés à votre mobilité.",
    stroke: "#D97706",
    fill: "#FFFFFF",
    titleColor: "#18181B",
    width: 186,
    height: 161,
    cx: 226,
    cy: 220,
    floatDuration: "5.1s",
    floatDelay: "1.1s",
    parallaxX: 12,
    parallaxY: -8,
    titleClass: "text-sm",
    textClass: "text-[11px]",
  },
  {
    id: "gauche-haut",
    title: "100% Vérifiées",
    text: "Chaque offre est contrôlée avant publication.",
    stroke: "#F59E0B",
    fill: "#FFFBEB",
    titleColor: "#92400E",
    width: 196,
    height: 170,
    cx: 394,
    cy: 118,
    floatDuration: "4.8s",
    floatDelay: "0.7s",
    parallaxX: 15,
    parallaxY: -10,
    titleClass: "text-sm",
    textClass: "text-[11px]",
  },
  {
    id: "gauche-bas",
    title: "Tous Contrats",
    text: "CDI, CDD, Intérim, Alternance & Insertion.",
    stroke: "#D97706",
    fill: "#FFFFFF",
    titleColor: "#18181B",
    width: 196,
    height: 170,
    cx: 394,
    cy: 322,
    floatDuration: "5.9s",
    floatDelay: "1.5s",
    parallaxX: 14,
    parallaxY: 10,
    titleClass: "text-sm",
    textClass: "text-[11px]",
  },
  {
    id: "centre",
    title: "Votre Avenir Décolle Ici",
    text: "Une passerelle humaine qui transforme chaque compétence en opportunité.",
    stroke: "#F59E0B",
    fill: "#FFFFFF",
    titleColor: "#B45309",
    width: 234,
    height: 203,
    cx: 580,
    cy: 220,
    floatDuration: "4.5s",
    floatDelay: "0s",
    parallaxX: 20,
    parallaxY: 12,
    titleClass: "text-base xl:text-lg",
    textClass: "text-xs",
  },
  {
    id: "droite-haut",
    title: "Employeurs Engagés",
    text: "Ils recrutent sur votre potentiel et votre motivation.",
    stroke: "#FACC15",
    fill: "#FEFCE8",
    titleColor: "#854D0E",
    width: 196,
    height: 170,
    cx: 766,
    cy: 118,
    floatDuration: "5.2s",
    floatDelay: "0.9s",
    parallaxX: -14,
    parallaxY: 9,
    titleClass: "text-sm",
    textClass: "text-[11px]",
  },
  {
    id: "droite-bas",
    title: "Suivi Humain",
    text: "Un accompagnement attentif jusqu'à l'embauche.",
    stroke: "#D97706",
    fill: "#FFFFFF",
    titleColor: "#18181B",
    width: 196,
    height: 170,
    cx: 766,
    cy: 322,
    floatDuration: "6.1s",
    floatDelay: "0.4s",
    parallaxX: -13,
    parallaxY: -9,
    titleClass: "text-sm",
    textClass: "text-[11px]",
  },
  {
    id: "aile-droite",
    title: "Réactivité",
    text: "Suivi en temps réel de chaque candidature.",
    stroke: "#F59E0B",
    fill: "#FFFBEB",
    titleColor: "#92400E",
    width: 186,
    height: 161,
    cx: 934,
    cy: 220,
    floatDuration: "5.4s",
    floatDelay: "1.7s",
    parallaxX: -11,
    parallaxY: 8,
    titleClass: "text-sm",
    textClass: "text-[11px]",
  },
  {
    id: "pointe-droite",
    title: "Succès Durable",
    text: "Construisons votre parcours ensemble.",
    stroke: "#D97706",
    fill: "#FFFBEB",
    titleColor: "#92400E",
    width: 164,
    height: 142,
    cx: 1078,
    cy: 312,
    floatDuration: "5.7s",
    floatDelay: "1.3s",
    parallaxX: -9,
    parallaxY: -7,
    titleClass: "text-xs",
    textClass: "text-[10px]",
  },
];

// Disposition Mobile compacte en vraie ruche 3x3 quinconce (356 x 380)
const MOBILE_COORDS: Record<string, { cx: number; cy: number; w: number; h: number }> = {
  "gauche-haut": { cx: 178, cy: 56, w: 108, h: 94 },
  "pointe-gauche": { cx: 84, cy: 110, w: 104, h: 90 },
  "droite-haut": { cx: 272, cy: 110, w: 104, h: 90 },
  "centre": { cx: 178, cy: 164, w: 118, h: 102 },
  "gauche-bas": { cx: 84, cy: 218, w: 104, h: 90 },
  "droite-bas": { cx: 272, cy: 218, w: 104, h: 90 },
  "aile-gauche": { cx: 178, cy: 272, w: 108, h: 94 },
  "aile-droite": { cx: 84, cy: 326, w: 104, h: 90 },
  "pointe-droite": { cx: 272, cy: 326, w: 104, h: 90 },
};

function HexSvgCard({
  cell,
  width,
  height,
  compact = false,
}: {
  cell: HexCellData;
  width?: number;
  height?: number;
  compact?: boolean;
}) {
  const styleVars = {
    "--float-duration": cell.floatDuration,
    "--float-delay": cell.floatDelay,
  } as CSSProperties;

  return (
    <div className="animate-hex-float" style={styleVars}>
      <div
        className="group relative select-none cursor-default transition-all duration-300 ease-out hover:scale-108 hover:-translate-y-1 hover:drop-shadow-[0_10px_18px_rgba(245,158,11,0.35)]"
        style={{ width: width ?? cell.width, height: height ?? cell.height }}
      >
        <svg
          viewBox="0 0 200 173.2"
          className="w-full h-full drop-shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]"
          aria-hidden="true"
        >
          <polygon
            points="51,4 149,4 196,86.6 149,169.2 51,169.2 4,86.6"
            fill={cell.fill}
            stroke={cell.stroke}
            strokeWidth={compact ? 5.5 : 4.5}
            strokeLinejoin="round"
          />
        </svg>

        <div
          className={`absolute inset-0 flex flex-col items-center justify-center text-center ${
            compact ? "px-[19%] py-[14%]" : "px-[21%] py-[16%]"
          }`}
        >
          <h3
            className={`font-extrabold leading-tight ${
              compact ? "text-[10px]" : cell.titleClass
            }`}
            style={{ color: cell.titleColor }}
          >
            {cell.title}
          </h3>
          <p
            className={`mt-0.5 text-slate-700 leading-tight ${
              compact ? "text-[8px]" : cell.textClass
            }`}
          >
            {cell.text}
          </p>
        </div>
      </div>
    </div>
  );
}

function BeeIcon({
  className = "",
  duration = "7s",
  delay = "0s",
}: {
  className?: string;
  duration?: string;
  delay?: string;
}) {
  const styleVars = {
    "--bee-duration": duration,
    "--bee-delay": delay,
  } as CSSProperties;

  return (
    <div className={`animate-bee-flight ${className}`} style={styleVars}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]"
      >
        <ellipse
          cx="20"
          cy="15"
          rx="7"
          ry="4"
          transform="rotate(-30 20 15)"
          fill="#FFFFFF"
          stroke="#475569"
          strokeWidth="1.5"
        />
        <ellipse
          cx="28"
          cy="15"
          rx="7"
          ry="4"
          transform="rotate(30 28 15)"
          fill="#FFFFFF"
          stroke="#475569"
          strokeWidth="1.5"
        />
        <ellipse
          cx="24"
          cy="27"
          rx="10"
          ry="7"
          fill="#FACC15"
          stroke="#18181B"
          strokeWidth="1.2"
        />
        <path
          d="M19 21.5V32.5M24 20V34M29 21.5V32.5"
          stroke="#18181B"
          strokeWidth="2.5"
        />
        <circle cx="34" cy="27" r="3.5" fill="#18181B" />
      </svg>
    </div>
  );
}

interface TrailHex {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  outline: boolean;
}

export function HoneycombBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopWrapRef = useRef<HTMLDivElement>(null);
  const lastSpawnRef = useRef({ x: 0, y: 0, id: 0 });
  const [desktopScale, setDesktopScale] = useState(1);
  const [pointer, setPointer] = useState({ x: 0, y: 0, active: false });
  const [trail, setTrail] = useState<TrailHex[]>([]);

  useEffect(() => {
    function updateScale() {
      if (!desktopWrapRef.current) return;
      const w = desktopWrapRef.current.clientWidth;
      setDesktopScale(Math.min(1, w / 1160));
    }
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  function spawnTrail(localX: number, localY: number) {
    const dx = localX - lastSpawnRef.current.x;
    const dy = localY - lastSpawnRef.current.y;
    if (dx * dx + dy * dy < 320) return;

    const id = ++lastSpawnRef.current.id;
    lastSpawnRef.current.x = localX;
    lastSpawnRef.current.y = localY;

      const colors = ["#FACC15", "#F59E0B", "#FDE047", "#D97706"];
      const newHex: TrailHex = {
        id,
        x: localX + (Math.random() - 0.5) * 14,
        y: localY + (Math.random() - 0.5) * 14,
        size: 11 + Math.round(Math.random() * 8),
        color: colors[id % colors.length],
        outline: id % 2 === 0,
      };

    setTrail((prev) => [...prev.slice(-14), newHex]);
    setTimeout(() => {
      setTrail((prev) => prev.filter((item) => item.id !== id));
    }, 750);
  }

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    setPointer({
      x: (localX / rect.width - 0.5) * 2,
      y: (localY / rect.height - 0.5) * 2,
      active: true,
    });
    spawnTrail(localX, localY);
  }

  function handleMouseLeave() {
    setPointer({ x: 0, y: 0, active: false });
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-white border-b border-amber-200/70 py-10 sm:py-14"
    >
      {/* Petites alvéoles subtiles qui suivent la souris (en arrière-plan) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {trail.map((item) => (
          <svg
            key={item.id}
            viewBox="0 0 200 173.2"
            className="absolute animate-hex-trail"
            style={{
              left: item.x,
              top: item.y,
              width: item.size,
              height: item.size * 0.866,
            }}
          >
            <polygon
              points="51,4 149,4 196,86.6 149,169.2 51,169.2 4,86.6"
              fill={item.outline ? "transparent" : "rgba(254, 243, 199, 0.55)"}
              stroke={item.color}
              strokeWidth="7"
              strokeLinejoin="round"
            />
          </svg>
        ))}
      </div>

      {/* Hexagones décoratifs en arrière-plan */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-60 transition-transform duration-300 ease-out"
        aria-hidden="true"
        style={{
          transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -10}px, 0)`,
        }}
      >
        <svg viewBox="0 0 200 173.2" className="absolute top-6 left-[4%] w-20 sm:w-24 h-20">
          <polygon points="51,4 149,4 196,86.6 149,169.2 51,169.2 4,86.6" fill="#FEF3C7" />
        </svg>
        <svg viewBox="0 0 200 173.2" className="absolute bottom-6 left-[12%] w-24 sm:w-28 h-24">
          <polygon points="51,4 149,4 196,86.6 149,169.2 51,169.2 4,86.6" fill="none" stroke="#FDE68A" strokeWidth="4" />
        </svg>
        <svg viewBox="0 0 200 173.2" className="absolute top-8 right-[5%] w-24 sm:w-28 h-24">
          <polygon points="51,4 149,4 196,86.6 149,169.2 51,169.2 4,86.6" fill="#FEF9C3" />
        </svg>
        <svg viewBox="0 0 200 173.2" className="absolute bottom-8 right-[14%] w-16 sm:w-20 h-16">
          <polygon points="51,4 149,4 196,86.6 149,169.2 51,169.2 4,86.6" fill="#FDE68A" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            La ruche de l&apos;emploi
          </span>
          <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Un écosystème actif où chaque talent trouve sa place
          </h2>
        </div>

        {/* Version Tablette / Desktop (>= 640px) : grappe horizontale mise à l'échelle */}
        <div
          ref={desktopWrapRef}
          className="hidden sm:block w-full overflow-hidden"
          style={{ height: Math.round(440 * desktopScale) }}
        >
          <div
            className="relative mx-auto w-[1160px] h-[440px] origin-top-left"
            style={{
              transform: `scale(${desktopScale})`,
              marginLeft: `calc(50% - ${(1160 * desktopScale) / 2}px)`,
            }}
          >
            <div
              className="absolute left-[145px] top-[38px] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${pointer.x * 24}px, ${pointer.y * 16}px, 0)`,
              }}
            >
              <BeeIcon duration="6.5s" delay="0s" />
            </div>
            <div
              className="absolute left-[65px] bottom-[56px] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${pointer.x * -18}px, ${pointer.y * 20}px, 0)`,
              }}
            >
              <BeeIcon duration="7.4s" delay="1.2s" />
            </div>
            <div
              className="absolute right-[130px] top-[44px] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${pointer.x * 20}px, ${pointer.y * -18}px, 0)`,
              }}
            >
              <BeeIcon duration="6.8s" delay="0.6s" />
            </div>
            <div
              className="absolute right-[190px] bottom-[22px] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${pointer.x * -22}px, ${pointer.y * -14}px, 0)`,
              }}
            >
              <BeeIcon duration="8s" delay="2s" />
            </div>

            {HEX_CELLS.map((cell) => (
              <div
                key={cell.id}
                className="absolute transition-transform duration-300 ease-out hover:z-20"
                style={{
                  left: cell.cx - cell.width / 2,
                  top: cell.cy - cell.height / 2,
                  transform: `translate3d(${pointer.x * cell.parallaxX}px, ${pointer.y * cell.parallaxY}px, 0)`,
                }}
              >
                <HexSvgCard cell={cell} />
              </div>
            ))}
          </div>
        </div>

        {/* Version Mobile (< 640px) : vraie ruche compacte 3x3 centrée et réduite */}
        <div className="sm:hidden relative mx-auto w-[356px] max-w-full h-[382px]">
          <div className="absolute left-2 top-2">
            <BeeIcon duration="6.5s" delay="0s" />
          </div>
          <div className="absolute right-2 top-2">
            <BeeIcon duration="6.8s" delay="0.8s" />
          </div>
          {HEX_CELLS.map((cell) => {
            const m = MOBILE_COORDS[cell.id];
            return (
              <div
                key={cell.id}
                className="absolute"
                style={{
                  left: m.cx - m.w / 2,
                  top: m.cy - m.h / 2,
                }}
              >
                <HexSvgCard cell={cell} width={m.w} height={m.h} compact />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
