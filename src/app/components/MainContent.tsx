import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  HardHat,
  ShieldCheck,
  AlertTriangle,
  Cpu,
  TrendingUp,
  TrendingDown,
  MapPin,
  Clock,
  Activity,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

// ─── Animated counter ──────────────────────────────────────────────────────────
function AnimatedNumber({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const [val, setVal] = useState(0);
  const raf = useRef<number | null>(null);
  const start = useRef<number | null>(null);
  const duration = 1200;

  useEffect(() => {
    const step = (ts: number) => {
      if (!start.current) start.current = ts;
      const progress = Math.min((ts - start.current) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(ease * target));
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [target]);

  return <>{prefix}{val.toLocaleString()}{suffix}</>;
}

// ─── Data ──────────────────────────────────────────────────────────────────────
const kpiCards = [
  {
    id: "workers",
    label: "Active Workers",
    value: 248,
    suffix: "",
    change: "+12 today",
    trend: "up",
    icon: HardHat,
    dark: false,
    accent: "#F4C542",
  },
  {
    id: "score",
    label: "Safety Score",
    value: 94,
    suffix: "%",
    change: "+2.1% vs last week",
    trend: "up",
    icon: ShieldCheck,
    dark: true,
    accent: "#F4C542",
  },
  {
    id: "incidents",
    label: "Open Incidents",
    value: 7,
    suffix: "",
    change: "−3 since yesterday",
    trend: "down",
    icon: AlertTriangle,
    dark: false,
    accent: "#EF4444",
  },
  {
    id: "ai",
    label: "AI Alerts Today",
    value: 23,
    suffix: "",
    change: "+5 hazards flagged",
    trend: "neutral",
    icon: Cpu,
    dark: false,
    accent: "#F59E0B",
  },
];

const incidents = [
  { id: "INC-0091", site: "Tower Block A", type: "PPE Violation", severity: "medium", time: "12 min ago", status: "open" },
  { id: "INC-0090", site: "Warehouse B", type: "Fall Hazard", severity: "high", time: "1 hr ago", status: "investigating" },
  { id: "INC-0089", site: "Site Perimeter", type: "Unauthorized Access", severity: "low", time: "3 hrs ago", status: "resolved" },
  { id: "INC-0088", site: "Crane Zone C", type: "Near Miss", severity: "high", time: "5 hrs ago", status: "resolved" },
];

const projects = [
  { name: "Northgate Tower", location: "Downtown", workers: 84, progress: 68, status: "on-track" },
  { name: "Harbor Logistics Hub", location: "Port District", workers: 57, progress: 41, status: "delayed" },
  { name: "Riverside Residential", location: "East Side", workers: 63, progress: 85, status: "on-track" },
  { name: "Industrial Expansion Z4", location: "North Zone", workers: 44, progress: 22, status: "at-risk" },
];

const severityDot: Record<string, string> = { high: "#EF4444", medium: "#F59E0B", low: "#22C55E" };

const statusCfg: Record<string, { label: string; color: string; bg: string }> = {
  open: { label: "Open", color: "#F59E0B", bg: "#FFF8E7" },
  investigating: { label: "Investigating", color: "#3B82F6", bg: "#EFF6FF" },
  resolved: { label: "Resolved", color: "#22C55E", bg: "#F0FDF4" },
};

const projectStatusCfg: Record<string, { label: string; color: string }> = {
  "on-track": { label: "On Track", color: "#22C55E" },
  "delayed": { label: "Delayed", color: "#EF4444" },
  "at-risk": { label: "At Risk", color: "#F59E0B" },
};

// ─── Section header ──────────────────────────────────────────────────────────
function SectionHeader({ title, sub, action }: { title: string; sub: string; action?: string }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h2 style={{ color: "#1C1C1C", fontSize: "15px", fontWeight: 800, letterSpacing: "-0.01em" }}>{title}</h2>
        <p style={{ color: "#AAAAAA", fontSize: "11.5px", marginTop: "2px" }}>{sub}</p>
      </div>
      {action && (
        <button
          className="flex items-center gap-1 text-xs font-semibold hover:opacity-70 transition-opacity"
          style={{ color: "#F4C542" }}
        >
          {action} <ArrowUpRight size={13} />
        </button>
      )}
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function MainContent() {
  return (
    <div className="space-y-7">

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }}
              className="rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden"
              style={{
                backgroundColor: card.dark ? "#1C1C1C" : "#FFFFFF",
                border: card.dark ? "none" : "1px solid #EBEBEB",
                minHeight: "148px",
              }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between">
                <div
                  className="flex items-center justify-center w-9 h-9 rounded-xl shrink-0"
                  style={{
                    backgroundColor: card.dark ? "#2A2A2A" : card.accent + "18",
                  }}
                >
                  <Icon size={18} style={{ color: card.dark ? card.accent : card.accent }} strokeWidth={2} />
                </div>
                <span
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold"
                  style={{
                    color: card.trend === "up" ? "#22C55E" : card.trend === "down" ? "#EF4444" : "#F59E0B",
                    backgroundColor:
                      card.trend === "up" ? "#F0FDF4" : card.trend === "down" ? "#FEF2F2" : "#FFFBEB",
                  }}
                >
                  {card.trend === "up" ? <TrendingUp size={10} /> : card.trend === "down" ? <TrendingDown size={10} /> : <Activity size={10} />}
                  {card.change}
                </span>
              </div>

              {/* Value */}
              <div className="mt-4">
                <div
                  style={{
                    color: card.dark ? "#FFFFFF" : "#1C1C1C",
                    fontSize: "36px",
                    fontWeight: 900,
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                  }}
                >
                  <AnimatedNumber target={card.value} suffix={card.suffix} />
                </div>
                <p
                  className="mt-1"
                  style={{
                    color: card.dark ? "#666" : "#AAAAAA",
                    fontSize: "11.5px",
                    fontWeight: 500,
                  }}
                >
                  {card.label}
                </p>
              </div>

              {/* Decorative accent corner */}
              <div
                className="absolute bottom-0 right-0 w-16 h-16 rounded-tl-3xl opacity-10"
                style={{ backgroundColor: card.accent }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* ── Middle row ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">

        {/* Incidents table */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
          className="xl:col-span-3 rounded-2xl overflow-hidden"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #EBEBEB" }}
        >
          <div className="px-6 pt-5 pb-4 border-b" style={{ borderColor: "#F4F4F4" }}>
            <SectionHeader title="Recent Incidents" sub="Latest logged safety events" action="View all" />
          </div>

          {/* Table header */}
          <div
            className="grid px-6 py-2.5"
            style={{
              gridTemplateColumns: "24px 1fr 100px 90px",
              backgroundColor: "#FAFAFA",
              borderBottom: "1px solid #F0F0F0",
            }}
          >
            {["", "Incident", "Status", "Time"].map((h) => (
              <span key={h} style={{ color: "#AAAAAA", fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>{h}</span>
            ))}
          </div>

          <div>
            {incidents.map((inc, i) => {
              const sc = statusCfg[inc.status];
              return (
                <motion.div
                  key={inc.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.35 + i * 0.06, ease: "easeOut" }}
                  className="grid items-center px-6 py-3.5 cursor-pointer hover:bg-[#FAFAFA] transition-colors"
                  style={{
                    gridTemplateColumns: "24px 1fr 100px 90px",
                    borderBottom: i < incidents.length - 1 ? "1px solid #F4F4F4" : "none",
                  }}
                >
                  {/* Severity dot */}
                  <div className="flex items-center">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: severityDot[inc.severity] }}
                    />
                  </div>

                  {/* Info */}
                  <div className="min-w-0 pr-2">
                    <div className="flex items-baseline gap-1.5">
                      <span style={{ color: "#1C1C1C", fontSize: "12.5px", fontWeight: 700 }}>{inc.id}</span>
                      <span style={{ color: "#888", fontSize: "12px" }}>— {inc.type}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin size={9} style={{ color: "#CCC" }} />
                      <span style={{ color: "#BBBBBB", fontSize: "10.5px" }}>{inc.site}</span>
                    </div>
                  </div>

                  {/* Status badge */}
                  <div>
                    <span
                      className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-700"
                      style={{
                        color: sc?.color,
                        backgroundColor: sc?.bg,
                        fontWeight: 600,
                      }}
                    >
                      {sc?.label}
                    </span>
                  </div>

                  {/* Time */}
                  <div className="flex items-center gap-1">
                    <Clock size={10} style={{ color: "#CCC" }} />
                    <span style={{ color: "#BBBBBB", fontSize: "10.5px" }}>{inc.time}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Projects panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.38, ease: "easeOut" }}
          className="xl:col-span-2 rounded-2xl overflow-hidden"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #EBEBEB" }}
        >
          <div className="px-6 pt-5 pb-4 border-b" style={{ borderColor: "#F4F4F4" }}>
            <SectionHeader title="Active Projects" sub="Site progress at a glance" action="All" />
          </div>

          <div className="px-6 divide-y" style={{ borderColor: "#F4F4F4" }}>
            {projects.map((proj, i) => {
              const psc = projectStatusCfg[proj.status];
              return (
                <motion.div
                  key={proj.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.42 + i * 0.07 }}
                  className="py-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p style={{ color: "#1C1C1C", fontSize: "12.5px", fontWeight: 700 }} className="truncate">
                        {proj.name}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <MapPin size={9} style={{ color: "#CCC" }} />
                        <span style={{ color: "#BBBBBB", fontSize: "10.5px" }}>{proj.location}</span>
                      </div>
                    </div>
                    <span
                      className="text-[9.5px] font-700 px-2 py-0.5 rounded-full shrink-0"
                      style={{
                        color: psc?.color,
                        backgroundColor: psc?.color + "18",
                        fontWeight: 700,
                      }}
                    >
                      {psc?.label}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="flex items-center gap-2.5">
                    <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ backgroundColor: "#F0F0F0" }}>
                      <motion.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${proj.progress}%` }}
                        transition={{ duration: 0.9, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                        style={{
                          backgroundColor: proj.status === "on-track" ? "#22C55E" : proj.status === "delayed" ? "#EF4444" : "#F59E0B",
                        }}
                      />
                    </div>
                    <span style={{ color: "#1C1C1C", fontSize: "11px", fontWeight: 800, minWidth: "30px" }}>
                      {proj.progress}%
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <HardHat size={9} style={{ color: "#CCC" }} />
                    <span style={{ color: "#BBBBBB", fontSize: "10.5px" }}>{proj.workers} workers on-site</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* ── AI Detection Banner ── */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.55, ease: "easeOut" }}
        className="rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-5 px-6 py-5 relative overflow-hidden"
        style={{ backgroundColor: "#1C1C1C" }}
      >
        {/* Yellow accent stripe */}
        <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl" style={{ backgroundColor: "#F4C542" }} />

        <div
          className="flex items-center justify-center w-12 h-12 rounded-xl shrink-0"
          style={{ backgroundColor: "#2A2A2A" }}
        >
          <Cpu size={22} style={{ color: "#F4C542" }} />
        </div>

        <div className="flex-1 min-w-0">
          <p style={{ color: "#FFFFFF", fontSize: "14px", fontWeight: 800, letterSpacing: "-0.01em" }}>
            AI Detection Engine —{" "}
            <span style={{ color: "#F4C542" }}>Live</span>
          </p>
          <p style={{ color: "#666", fontSize: "11.5px", marginTop: "3px" }}>
            Monitoring 12 camera feeds across 4 active sites. No critical alerts in the past 30 minutes.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="flex flex-col items-end gap-0.5">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: "#22C55E" }} />
              <span style={{ color: "#22C55E", fontSize: "11px", fontWeight: 700 }}>12 Feeds Active</span>
            </div>
            <span style={{ color: "#555", fontSize: "10px" }}>PPE · Hazard · Access</span>
          </div>

          <button
            className="px-4 py-2.5 rounded-xl text-xs font-800 transition-all hover:opacity-90 active:scale-95 shrink-0"
            style={{ backgroundColor: "#F4C542", color: "#1C1C1C", fontWeight: 800 }}
          >
            View Live Feed
          </button>
        </div>
      </motion.div>

    </div>
  );
}
