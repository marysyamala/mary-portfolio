import type { ReactElement } from "react";

type Kind = "meal" | "chat" | "chart" | "order";

const VB = "0 0 320 180";
const T = "var(--text)";
const RED = "var(--anchor)";
const CARD = "#ffffff";
const BORDER = "var(--border)";

const THUMBS: Record<Kind, ReactElement> = {
  // MealPilot — weekly meal planner board
  meal: (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="16" width="78" height="9" rx="4.5" fill={T} opacity="0.8" />
      <rect x="20" y="31" width="46" height="6" rx="3" fill={T} opacity="0.22" />
      <circle cx="296" cy="24" r="7" fill={RED} />
      {[20, 94, 168, 242].map((x) => (
        <g key={x}>
          <rect x={x} y="56" width="30" height="6" rx="3" fill={T} opacity="0.28" />
          <rect x={x} y="70" width="54" height="32" rx="7" fill={CARD} stroke={BORDER} />
          <rect x={x + 10} y="82" width="30" height="5" rx="2.5" fill={T} opacity="0.2" />
          <rect x={x} y="108" width="54" height="32" rx="7" fill={CARD} stroke={BORDER} />
          <rect x={x + 10} y="120" width="24" height="5" rx="2.5" fill={T} opacity="0.2" />
        </g>
      ))}
    </svg>
  ),

  // UTD Chatbot — chat conversation
  chat: (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <circle cx="31" cy="26" r="9" fill={T} opacity="0.8" />
      <rect x="47" y="22" width="60" height="8" rx="4" fill={T} opacity="0.3" />
      <rect x="20" y="50" width="150" height="26" rx="13" fill={CARD} stroke={BORDER} />
      <rect x="33" y="60" width="112" height="6" rx="3" fill={T} opacity="0.25" />
      <rect x="120" y="86" width="180" height="26" rx="13" fill={T} opacity="0.9" />
      <rect x="134" y="96" width="120" height="6" rx="3" fill="#ffffff" opacity="0.6" />
      <rect x="20" y="122" width="120" height="22" rx="11" fill={CARD} stroke={BORDER} />
      <rect x="33" y="130" width="78" height="6" rx="3" fill={T} opacity="0.25" />
      <rect x="20" y="154" width="240" height="16" rx="8" fill={CARD} stroke={BORDER} />
      <circle cx="289" cy="162" r="11" fill={RED} />
    </svg>
  ),

  // Stock Market Prediction — trend chart with a predicted point
  chart: (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="16" width="70" height="9" rx="4.5" fill={T} opacity="0.8" />
      <rect x="252" y="16" width="48" height="9" rx="4.5" fill={T} opacity="0.14" />
      <g stroke={T} strokeOpacity="0.08">
        <line x1="20" y1="66" x2="300" y2="66" />
        <line x1="20" y1="100" x2="300" y2="100" />
        <line x1="20" y1="134" x2="300" y2="134" />
      </g>
      <path
        d="M20 128 L68 104 L108 118 L150 82 L190 96 L230 64 L268 76 L300 52 L300 152 L20 152 Z"
        fill={T}
        opacity="0.08"
      />
      <path
        d="M20 128 L68 104 L108 118 L150 82 L190 96 L230 64 L268 76 L300 52"
        fill="none"
        stroke={T}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="300" cy="52" r="11" fill="none" stroke={RED} strokeOpacity="0.4" />
      <circle cx="300" cy="52" r="5.5" fill={RED} />
    </svg>
  ),

  // Automated Food Ordering — order summary / receipt
  order: (
    <svg viewBox={VB} xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="16" width="86" height="9" rx="4.5" fill={T} opacity="0.8" />
      <rect x="20" y="31" width="40" height="6" rx="3" fill={T} opacity="0.22" />
      {[52, 84].map((y) => (
        <g key={y}>
          <rect x="20" y={y} width="22" height="22" rx="6" fill={T} opacity="0.12" />
          <rect x="52" y={y + 4} width="90" height="6" rx="3" fill={T} opacity="0.3" />
          <rect x="52" y={y + 14} width="54" height="5" rx="2.5" fill={T} opacity="0.18" />
          <rect x="266" y={y + 6} width="34" height="7" rx="3.5" fill={T} opacity="0.45" />
        </g>
      ))}
      <line x1="20" y1="124" x2="300" y2="124" stroke={T} strokeOpacity="0.12" strokeDasharray="4 4" />
      <rect x="20" y="134" width="50" height="8" rx="4" fill={T} opacity="0.75" />
      <rect x="180" y="150" width="120" height="20" rx="10" fill={RED} />
    </svg>
  ),
};

export default function ProjectThumb({ kind }: { kind: Kind }) {
  return (
    <div className="projectThumb" aria-hidden="true">
      {THUMBS[kind]}
    </div>
  );
}
