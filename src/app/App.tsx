import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sidebar } from "./components/Sidebar";
import { TopHeader } from "./components/TopHeader";
import { MainContent } from "./components/MainContent";
import { LandingPage } from "./components/LandingPage";

const pageLabels: Record<string, string> = {
  workers: "Workers",
  equipment: "Equipment",
  projects: "Projects",
  incidents: "Incident Reporting",
  "ai-detection": "AI Detection",
  profile: "Profile",
};

const pageIcons: Record<string, string> = {
  workers: "👷",
  equipment: "🔧",
  projects: "📁",
  incidents: "⚠️",
  "ai-detection": "🤖",
  profile: "👤",
};

function EmptyState({ activeItem }: { activeItem: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex flex-col items-center justify-center rounded-2xl"
      style={{
        backgroundColor: "#FFFFFF",
        border: "1px solid #EBEBEB",
        minHeight: "420px",
      }}
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ backgroundColor: "#F4F4F4", fontSize: "28px" }}
      >
        {pageIcons[activeItem] ?? "🏗️"}
      </div>
      <p
        style={{
          color: "#1C1C1C",
          fontSize: "16px",
          fontWeight: 800,
          letterSpacing: "-0.01em",
        }}
      >
        {pageLabels[activeItem] ?? "Page"} Coming Soon
      </p>
      <p
        style={{
          color: "#AAAAAA",
          fontSize: "12.5px",
          marginTop: "6px",
        }}
      >
        This module is currently under construction.
      </p>
      <div className="mt-6">
        <div
          className="h-1 w-16 rounded-full"
          style={{ backgroundColor: "#F4C542" }}
        />
      </div>
    </motion.div>
  );
}

function Dashboard({ onGoHome }: { onGoHome: () => void }) {
  const [activeItem, setActiveItem] = useState("dashboard");

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#F8F9FA" }}
    >
      <Sidebar
        activeItem={activeItem}
        onNavChange={setActiveItem}
        onGoHome={onGoHome}
      />
      <div className="ml-[220px]">
        <TopHeader activeItem={activeItem} />
        <main className="pt-[68px]">
          <div className="px-7 py-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {activeItem === "dashboard" ? (
                  <MainContent />
                ) : (
                  <EmptyState activeItem={activeItem} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<"landing" | "dashboard">(
    "landing",
  );

  return (
    <AnimatePresence mode="wait">
      {view === "landing" ? (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <LandingPage
            onEnterDashboard={() => setView("dashboard")}
          />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full"
        >
          <Dashboard onGoHome={() => setView("landing")} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}