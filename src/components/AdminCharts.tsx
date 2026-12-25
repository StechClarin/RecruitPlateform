"use client";

import { useState } from "react";
import { DailyVisitStat } from "@/lib/types";

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

export function DonutChart({
  title,
  subtitle,
  segments,
  centerValue,
  centerLabel,
}: {
  title: string;
  subtitle?: string;
  segments: DonutSegment[];
  centerValue: string | number;
  centerLabel: string;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const total = segments.reduce((acc, s) => acc + s.value, 0);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  const computed = segments.reduce<
    Array<DonutSegment & { length: number; offset: number; pct: number }>
  >((acc, seg) => {
    const prevUsed = acc.reduce((sum, item) => sum + item.length, 0);
    const pct = total > 0 ? (seg.value / total) * 100 : 0;
    const length = total > 0 ? (seg.value / total) * circumference : 0;
    acc.push({ ...seg, length, offset: -prevUsed, pct });
    return acc;
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] flex flex-col justify-between">
      <div className="mb-4">
        <h3 className="text-sm font-extrabold text-slate-900">{title}</h3>
        {subtitle && (
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Donut SVG */}
        <div className="relative w-40 h-40 shrink-0">
          <svg viewBox="0 0 144 144" className="w-full h-full -rotate-90">
            <circle
              cx="72"
              cy="72"
              r={radius}
              fill="none"
              stroke="#F1F5F9"
              strokeWidth="18"
            />
            {total > 0 &&
              computed.map((seg) =>
                seg.value > 0 ? (
                  <circle
                    key={seg.label}
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={hovered === seg.label ? 22 : 18}
                    strokeDasharray={`${seg.length} ${circumference}`}
                    strokeDashoffset={seg.offset}
                    className="transition-all duration-200 cursor-pointer"
                    onMouseEnter={() => setHovered(seg.label)}
                    onMouseLeave={() => setHovered(null)}
                  />
                ) : null
              )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-2xl font-extrabold text-slate-900">
              {centerValue}
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              {centerLabel}
            </span>
          </div>
        </div>

        {/* Légende */}
        <div className="flex-1 w-full space-y-2">
          {computed.map((seg) => (
            <div
              key={seg.label}
              onMouseEnter={() => setHovered(seg.label)}
              onMouseLeave={() => setHovered(null)}
              className={`flex items-center justify-between gap-2 rounded-lg px-2 py-1 text-xs transition-colors ${
                hovered === seg.label ? "bg-indigo-50" : ""
              }`}
            >
              <span className="inline-flex items-center gap-2 text-slate-700 font-semibold truncate">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: seg.color }}
                />
                <span className="truncate">{seg.label}</span>
              </span>
              <span className="font-bold text-slate-900 shrink-0">
                {seg.value}{" "}
                <span className="text-slate-400 font-medium">
                  ({Math.round(seg.pct)}%)
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function VisitsAreaChart({ data }: { data: DailyVisitStat[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const totalVisits = data.reduce((s, d) => s + d.visits, 0);
  const totalUnique = data.reduce((s, d) => s + d.uniqueVisitors, 0);
  const avgVisits = data.length > 0 ? Math.round(totalVisits / data.length) : 0;

  const width = 680;
  const height = 220;
  const padL = 38;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxVal = Math.max(50, ...data.map((d) => d.visits)) * 1.15;

  const points = data.map((d, i) => {
    const x =
      data.length > 1
        ? padL + (i / (data.length - 1)) * plotW
        : padL + plotW / 2;
    const y = padT + plotH - (d.visits / maxVal) * plotH;
    const yUnique = padT + plotH - (d.uniqueVisitors / maxVal) * plotH;
    return { ...d, x, y, yUnique };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const uniquePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.yUnique}`)
    .join(" ");
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${padT + plotH} L ${points[0].x} ${padT + plotH} Z`
      : "";

  const activePoint = activeIdx !== null ? points[activeIdx] : points[points.length - 1];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            Trafic du site
          </span>
          <h3 className="text-lg font-extrabold text-slate-900">
            Évolution des visites ({data.length} derniers jours)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="rounded-xl bg-[#F5F7FF] border border-[#C7D2FE] px-3 py-2">
            <span className="text-slate-500 block">Visites totales</span>
            <span className="text-base font-extrabold text-[#090F36]">
              {totalVisits.toLocaleString("fr-FR")}
            </span>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
            <span className="text-slate-500 block">Visiteurs uniques</span>
            <span className="text-base font-extrabold text-slate-900">
              {totalUnique.toLocaleString("fr-FR")}
            </span>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
            <span className="text-slate-500 block">Moyenne / jour</span>
            <span className="text-base font-extrabold text-slate-900">
              {avgVisits}
            </span>
          </div>
        </div>
      </div>

      {/* Info-bulle dynamique */}
      {activePoint && (
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
              Visites totales
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="h-2.5 w-2.5 rounded-full bg-[#090F36]" />
              Visiteurs uniques
            </span>
          </div>
          <div className="font-bold text-slate-800 bg-indigo-50 border border-indigo-200 rounded-lg px-2.5 py-1">
            {activePoint.label} :{" "}
            <span className="text-[#090F36]">{activePoint.visits} visites</span>{" "}
            • {activePoint.uniqueVisitors} uniques
          </div>
        </div>
      )}

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-56 min-w-[520px]"
        >
          <defs>
            <linearGradient id="visitsGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Lignes horizontales de grille */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = padT + plotH - ratio * plotH;
            const val = Math.round(ratio * maxVal);
            return (
              <g key={ratio}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400 text-[10px]"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Aire et courbes */}
          {areaPath && <path d={areaPath} fill="url(#visitsGradient)" />}
          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke="#2563EB"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {uniquePath && (
            <path
              d={uniquePath}
              fill="none"
              stroke="#090F36"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          )}

          {/* Points interactifs */}
          {points.map((p, idx) => (
            <g
              key={p.date}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={p.x - 24}
                y={padT}
                width={48}
                height={plotH + 20}
                fill="transparent"
              />
              <circle
                cx={p.x}
                cy={p.y}
                r={activeIdx === idx ? 6 : 4}
                fill="#FFFFFF"
                stroke="#2563EB"
                strokeWidth="2.5"
              />
              <circle
                cx={p.x}
                cy={p.yUnique}
                r={activeIdx === idx ? 4.5 : 3}
                fill="#090F36"
              />
              <text
                x={p.x}
                y={height - 8}
                textAnchor="middle"
                className="fill-slate-500 text-[10px] font-medium"
              >
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
