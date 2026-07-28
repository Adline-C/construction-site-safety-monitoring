import {
  LayoutDashboard,
  HardHat,
  Wrench,
  FolderOpen,
  AlertTriangle,
  Cpu,
  UserCircle,
  ShieldCheck,
  Home,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: HardHat, label: "Workers", id: "workers" },
  { icon: Wrench, label: "Equipment", id: "equipment" },
  { icon: FolderOpen, label: "Projects", id: "projects" },
  { icon: AlertTriangle, label: "Incident Reporting", id: "incidents" },
  { icon: Cpu, label: "AI Detection", id: "ai-detection" },
  { icon: UserCircle, label: "Profile", id: "profile" },
];

interface SidebarProps {
  activeItem: string;
  onNavChange: (id: string) => void;
  onGoHome?: () => void;
}

export function Sidebar({ activeItem, onNavChange, onGoHome }: SidebarProps) {
  return (
    <aside
      className="fixed left-0 top-0 h-full w-[220px] flex flex-col z-30"
      style={{ backgroundColor: "#1C1C1C" }}
    >
      {/* Logo */}
      <div className="flex flex-col items-start px-6 pt-8 pb-6">
        <div className="flex items-center gap-2.5 mb-1">
          <div
            className="flex items-center justify-center w-8 h-8 rounded-md shrink-0"
            style={{ backgroundColor: "#F4C542" }}
          >
            <ShieldCheck size={17} style={{ color: "#1C1C1C" }} strokeWidth={2.5} />
          </div>
          <span
            style={{
              color: "#FFFFFF",
              fontSize: "15px",
              fontWeight: 800,
              letterSpacing: "0.02em",
            }}
          >
            SafeSite
            <span style={{ color: "#F4C542" }}> AI</span>
          </span>
        </div>
        <div
          className="ml-[42px]"
          style={{ color: "#555", fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase" }}
        >
          Safety Platform
        </div>
      </div>

      {/* Divider */}
      <div className="mx-6 h-px" style={{ backgroundColor: "#2A2A2A" }} />

      {/* Back to homepage */}
      {onGoHome && (
        <div className="px-3 pt-4">
          <button
            onClick={onGoHome}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-150 hover:bg-white/5"
            style={{ color: "#555" }}
          >
            <Home size={14} style={{ color: "#555", flexShrink: 0 }} />
            <span style={{ fontSize: "11.5px", fontWeight: 500 }}>Back to Home</span>
          </button>
        </div>
      )}

      {/* Nav label */}
      <div className="px-6 pt-6 pb-3">
        <span
          style={{
            color: "#444",
            fontSize: "9.5px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          Navigation
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, id }) => {
          const isActive = activeItem === id;
          return (
            <button
              key={id}
              onClick={() => onNavChange(id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 relative group"
              style={{
                backgroundColor: isActive ? "#F4C542" : "transparent",
                color: isActive ? "#1C1C1C" : "#888",
              }}
            >
              <Icon
                size={16}
                strokeWidth={isActive ? 2.5 : 2}
                style={{ color: isActive ? "#1C1C1C" : "#555", flexShrink: 0 }}
                className="transition-colors group-hover:!text-[#F4C542]"
              />
              <span
                className="transition-colors"
                style={{
                  fontSize: "12.5px",
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? "#1C1C1C" : "#888",
                }}
              >
                {label}
              </span>
              {!isActive && (
                <style>{`button:hover .nav-label-${id} { color: #F4C542 !important; }`}</style>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom status */}
      <div className="p-4">
        <div
          className="rounded-xl p-4"
          style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: "#22C55E" }}
            />
            <span style={{ color: "#22C55E", fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em" }}>
              SYSTEM ONLINE
            </span>
          </div>
          <p style={{ color: "#555", fontSize: "10.5px", lineHeight: "1.5" }}>
            All sensors active.<br />12 AI feeds running.
          </p>
        </div>
      </div>
    </aside>
  );
}
