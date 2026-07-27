import { Bell, Search, ChevronDown } from "lucide-react";

const pageTitles: Record<string, { title: string; breadcrumb: string }> = {
  dashboard: { title: "Dashboard", breadcrumb: "Overview" },
  workers: { title: "Workers", breadcrumb: "Workforce Management" },
  equipment: { title: "Equipment", breadcrumb: "Asset Tracking" },
  projects: { title: "Projects", breadcrumb: "Site Projects" },
  incidents: { title: "Incident Reporting", breadcrumb: "Safety Events" },
  "ai-detection": { title: "AI Detection", breadcrumb: "Live Monitoring" },
  profile: { title: "Profile", breadcrumb: "Account" },
};

interface TopHeaderProps {
  activeItem: string;
}

export function TopHeader({ activeItem }: TopHeaderProps) {
  const page = pageTitles[activeItem] ?? pageTitles["dashboard"];
  const today = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(new Date());

  return (
    <header
      className="fixed top-0 left-[220px] right-0 z-20 flex items-center px-8 h-[68px]"
      style={{
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #EBEBEB",
      }}
    >
      {/* Left: breadcrumb + title */}
      <div className="flex flex-col justify-center flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span style={{ color: "#AAAAAA", fontSize: "10.5px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            SafeSite AI
          </span>
          <span style={{ color: "#DDDDDD", fontSize: "10px" }}>/</span>
          <span style={{ color: "#F4C542", fontSize: "10.5px", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>
            {page.breadcrumb}
          </span>
        </div>
        <h1
          style={{
            color: "#1C1C1C",
            fontSize: "18px",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          {page.title}
        </h1>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Date */}
        <span
          className="hidden lg:block"
          style={{ color: "#AAAAAA", fontSize: "11px" }}
        >
          {today}
        </span>

        {/* Divider */}
        <div className="hidden lg:block w-px h-5" style={{ backgroundColor: "#EBEBEB" }} />

        {/* Search */}
        <button
          className="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors hover:bg-gray-50"
          style={{ border: "1px solid #EBEBEB" }}
        >
          <Search size={13} style={{ color: "#AAAAAA" }} />
          <span style={{ color: "#AAAAAA", fontSize: "12px" }}>Search</span>
        </button>

        {/* Bell */}
        <button
          className="relative flex items-center justify-center w-9 h-9 rounded-lg transition-colors hover:bg-gray-50"
          style={{ border: "1px solid #EBEBEB" }}
        >
          <Bell size={15} style={{ color: "#555" }} />
          <span
            className="absolute top-1.5 right-1.5 w-[7px] h-[7px] rounded-full"
            style={{ backgroundColor: "#EF4444", border: "1.5px solid white" }}
          />
        </button>

        {/* Divider */}
        <div className="w-px h-5" style={{ backgroundColor: "#EBEBEB" }} />

        {/* User */}
        <button className="flex items-center gap-2.5 group">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
            style={{ backgroundColor: "#1C1C1C" }}
          >
            <span style={{ color: "#F4C542", fontSize: "11px", fontWeight: 800 }}>SO</span>
          </div>
          <div className="hidden md:flex flex-col leading-none">
            <span style={{ color: "#1C1C1C", fontSize: "12px", fontWeight: 700 }}>Safety Officer</span>
            <span style={{ color: "#AAAAAA", fontSize: "10px", marginTop: "2px" }}>Administrator</span>
          </div>
          <ChevronDown size={12} style={{ color: "#AAAAAA" }} className="hidden md:block" />
        </button>
      </div>
    </header>
  );
}
