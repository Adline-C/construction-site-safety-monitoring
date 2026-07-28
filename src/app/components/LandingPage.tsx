import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  HardHat,
  Wrench,
  FolderOpen,
  AlertTriangle,
  Cpu,
  Eye,
  BarChart3,
  Clock,
  Award,
  Users,
  Zap,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import catVideo from "../../imports/cat_video.mp4";

// ─── Capabilities data ─────────────────────────────────────────────────────────
const capabilities = [
  {
    icon: Cpu,
    title: "AI PPE Detection",
    desc: "Real-time computer vision to detect missing helmets, vests, and safety equipment across all camera feeds.",
  },
  {
    icon: AlertTriangle,
    title: "Incident Reporting",
    desc: "Instant digital incident logs with photo evidence, worker details, and automated escalation workflows.",
  },
  {
    icon: Eye,
    title: "Live Monitoring",
    desc: "24/7 AI-powered surveillance across multiple sites with instant hazard alerts sent to safety officers.",
  },
  {
    icon: HardHat,
    title: "Worker Management",
    desc: "Track worker certifications, safety scores, on-site hours, and compliance status in real time.",
  },
  {
    icon: Wrench,
    title: "Equipment Tracking",
    desc: "Monitor machine safety checks, maintenance schedules, and operator qualification compliance.",
  },
  {
    icon: BarChart3,
    title: "Safety Intelligence",
    desc: "Deep analytics and trend reports that help you predict incidents before they happen.",
  },
];

// ─── Why choose us stats ───────────────────────────────────────────────────────
const whyStats = [
  { icon: Clock, value: "Real-Time", label: "AI Analysis", desc: "Instant hazard detection across all live feeds with sub-second response." },
  { icon: Zap, value: "23K+", label: "Hazards Detected", desc: "Dangerous conditions flagged and resolved across client sites this year." },
  { icon: Award, value: "99.9%", label: "Platform Uptime", desc: "Enterprise-grade infrastructure ensuring your safety data is always accessible." },
  { icon: Users, value: "3,200+", label: "Workers Monitored", desc: "Active workers across 40+ construction sites trust SafeSite AI daily." },
];

// ─── Scroll helper ─────────────────────────────────────────────────────────────
const navLinks = [
  { label: "Home",     id: "section-home" },
  { label: "Features", id: "section-features" },
  { label: "Projects", id: "section-projects" },
  { label: "About",    id: "section-about" },
  { label: "Contact",  id: "section-contact" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ─── Nav ───────────────────────────────────────────────────────────────────────
function LandingNav({ onEnterDashboard }: { onEnterDashboard: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(28,28,28,0.97)" : "rgba(28,28,28,0.35)",
        backdropFilter: "blur(10px)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
        {/* Logo — clicks scroll to top */}
        <button
          onClick={() => scrollTo("section-home")}
          className="flex items-center gap-2.5"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-md" style={{ backgroundColor: "#F4C542" }}>
            <ShieldCheck size={16} style={{ color: "#1C1C1C" }} strokeWidth={2.5} />
          </div>
          <span style={{ color: "#FFFFFF", fontSize: "15px", fontWeight: 800, letterSpacing: "0.01em" }}>
            SafeSite<span style={{ color: "#F4C542" }}> AI</span>
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="transition-opacity hover:opacity-100"
              style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", fontWeight: 500 }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={onEnterDashboard}
            className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-lg transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "#F4C542", color: "#1C1C1C", fontSize: "12.5px", fontWeight: 800 }}
          >
            Enter Dashboard <ArrowRight size={13} />
          </button>
          <button
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg"
            style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={18} style={{ color: "#fff" }} /> : <Menu size={18} style={{ color: "#fff" }} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden"
            style={{ backgroundColor: "rgba(28,28,28,0.98)" }}
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {navLinks.map(({ label, id }) => (
                <button
                  key={id}
                  onClick={() => { scrollTo(id); setMenuOpen(false); }}
                  className="text-left"
                  style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}
                >
                  {label}
                </button>
              ))}
              <button
                onClick={onEnterDashboard}
                className="mt-2 px-4 py-2.5 rounded-lg text-sm font-bold"
                style={{ backgroundColor: "#F4C542", color: "#1C1C1C" }}
              >
                Enter Dashboard
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────────
function Hero({ onEnterDashboard }: { onEnterDashboard: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <div id="section-home" ref={ref} className="w-full overflow-hidden" style={{ position: "relative", height: "100vh", minHeight: "600px" }}>
      {/* Parallax background video */}
      <motion.div className="absolute inset-0 w-full h-full" style={{ y: imgY }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-[115%] object-cover object-center"
          style={{ display: "block" }}
        >
          <source src={catVideo} type="video/mp4" />
        </video>
      </motion.div>

      {/* Overlay layers */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(28,28,28,0.88) 0%, rgba(28,28,28,0.55) 60%, rgba(28,28,28,0.75) 100%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(28,28,28,0.9) 0%, transparent 50%)" }} />

      {/* Yellow accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: "#F4C542" }} />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="h-px w-8" style={{ backgroundColor: "#F4C542" }} />
          <span
            style={{
              color: "#F4C542",
              fontSize: "10.5px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            Industrial Safety Intelligence
          </span>
          <div className="h-px w-8" style={{ backgroundColor: "#F4C542" }} />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="max-w-4xl"
          style={{
            color: "#FFFFFF",
            fontSize: "clamp(36px, 6vw, 72px)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          Protecting Your
          <br />
          <span style={{ color: "#F4C542" }}>Workforce</span>{" "}
          With AI
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
          className="max-w-xl mt-5"
          style={{ color: "rgba(255,255,255,0.6)", fontSize: "clamp(14px, 1.8vw, 17px)", lineHeight: 1.6 }}
        >
          Real-time AI detection, incident reporting, and site-wide safety monitoring —
          built for the construction industry.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-3 mt-9"
        >
          <button
            onClick={onEnterDashboard}
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "#F4C542", color: "#1C1C1C", fontSize: "14px", fontWeight: 800 }}
          >
            Enter Dashboard <ArrowRight size={16} />
          </button>
          <button
            onClick={() => scrollTo("section-features")}
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl border transition-all hover:bg-white/10"
            style={{ color: "#FFFFFF", fontSize: "14px", fontWeight: 600, borderColor: "rgba(255,255,255,0.25)" }}
          >
            Learn More
          </button>
        </motion.div>

        {/* Bottom stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-8 sm:gap-14"
        >
          {[
            { value: "248", label: "Active Workers" },
            { value: "94.2%", label: "Safety Score" },
            { value: "12", label: "AI Camera Feeds" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <span style={{ color: "#F4C542", fontSize: "22px", fontWeight: 900, letterSpacing: "-0.03em" }}>{s.value}</span>
              <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "10.5px", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>{s.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-10 right-8 flex flex-col items-center gap-1"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={18} style={{ color: "rgba(255,255,255,0.3)" }} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

// ─── Capabilities section ──────────────────────────────────────────────────────
function CapabilitiesSection({ onEnterDashboard }: { onEnterDashboard: () => void }) {
  return (
    <section id="section-features" style={{ backgroundColor: "#F8F9FA" }} className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Left description column — matches Lynch & Powell "SERVICES" left panel */}
          <div className="lg:col-span-1 flex flex-col justify-start">
            <div className="h-1 w-10 mb-6 rounded-full" style={{ backgroundColor: "#F4C542" }} />
            <h2
              style={{
                color: "#1C1C1C",
                fontSize: "clamp(26px, 3vw, 34px)",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}
            >
              OUR<br />CAPABILITIES
            </h2>
            <p
              className="mt-5"
              style={{ color: "#888888", fontSize: "13px", lineHeight: 1.8 }}
            >
              SafeSite AI brings enterprise-grade safety technology to construction sites of any scale.
              Explore our full suite of AI-powered tools designed to protect your workforce
              and keep projects compliant.
            </p>
            <button
              onClick={onEnterDashboard}
              className="mt-7 flex items-center gap-2 px-5 py-3 rounded-lg self-start transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "#F4C542", color: "#1C1C1C", fontSize: "12.5px", fontWeight: 800 }}
            >
              Access Dashboard <ArrowRight size={13} />
            </button>
          </div>

          {/* Right: 2×3 capability cards */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.07, ease: "easeOut" }}
                  className="group rounded-2xl p-6 flex flex-col gap-4 cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #EBEBEB",
                  }}
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0 transition-colors duration-200"
                    style={{ backgroundColor: "#F4F4F4" }}
                  >
                    <Icon size={19} style={{ color: "#1C1C1C" }} strokeWidth={1.8} />
                  </div>
                  <div>
                    <p style={{ color: "#1C1C1C", fontSize: "13.5px", fontWeight: 800 }}>{cap.title}</p>
                    <p className="mt-1.5" style={{ color: "#AAAAAA", fontSize: "12px", lineHeight: 1.7 }}>
                      {cap.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 mt-auto opacity-0 group-hover:opacity-100 transition-opacity">
                    <span style={{ color: "#F4C542", fontSize: "11px", fontWeight: 700 }}>Learn more</span>
                    <ArrowRight size={11} style={{ color: "#F4C542" }} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Us ─────────────────────────────────────────────────────────────
function WhyChooseUs() {
  return (
    <section id="section-projects" style={{ backgroundColor: "#FFFFFF" }} className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden aspect-[4/3] w-full">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwYWVyaWFsJTIwc2FmZXR5JTIwd29ya2VycyUyMHRlYW18ZW58MXx8fHwxNzg1MTY1NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Construction workers on site"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="absolute -bottom-5 -right-4 rounded-2xl px-5 py-4 shadow-xl"
              style={{ backgroundColor: "#1C1C1C", border: "1px solid #2A2A2A" }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#22C55E" }} />
                <span style={{ color: "#22C55E", fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.12em" }}>AI LIVE</span>
              </div>
              <p style={{ color: "#FFFFFF", fontSize: "20px", fontWeight: 900, lineHeight: 1 }}>12</p>
              <p style={{ color: "#666", fontSize: "10.5px" }}>Feeds Active</p>
            </motion.div>
          </motion.div>

          {/* Right: stats grid */}
          <div>
            <div className="mb-8">
              <div className="h-1 w-8 rounded-full mb-5" style={{ backgroundColor: "#F4C542" }} />
              <h2
                style={{
                  color: "#1C1C1C",
                  fontSize: "clamp(24px, 3vw, 36px)",
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                }}
              >
                WHY CHOOSE<br />
                <span style={{ color: "#F4C542" }}>SAFESITE AI?</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {whyStats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: "#F4C54220" }}
                      >
                        <Icon size={14} style={{ color: "#F4C542" }} strokeWidth={2} />
                      </div>
                      <span
                        style={{ color: "#1C1C1C", fontSize: "18px", fontWeight: 900, letterSpacing: "-0.02em" }}
                      >
                        {stat.value}
                      </span>
                      <span style={{ color: "#BBBBBB", fontSize: "11px", fontWeight: 600 }}>{stat.label}</span>
                    </div>
                    <p style={{ color: "#AAAAAA", fontSize: "12px", lineHeight: 1.7, paddingLeft: "36px" }}>
                      {stat.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA band ─────────────────────────────────────────────────────────────────
function CTABand({ onEnterDashboard }: { onEnterDashboard: () => void }) {
  return (
    <section id="section-about" style={{ backgroundColor: "#F4C542" }} className="py-14 px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p style={{ color: "#1C1C1C", fontSize: "clamp(18px, 2.5vw, 26px)", fontWeight: 900, letterSpacing: "-0.02em" }}>
            Ready to transform your site safety?
          </p>
          <p style={{ color: "rgba(28,28,28,0.55)", fontSize: "13px", marginTop: "4px" }}>
            Join 3,200+ workers already protected by SafeSite AI.
          </p>
        </div>
        <button
          onClick={onEnterDashboard}
          className="flex items-center gap-2 px-7 py-3.5 rounded-xl shrink-0 transition-all hover:opacity-90 active:scale-95"
          style={{ backgroundColor: "#1C1C1C", color: "#FFFFFF", fontSize: "13.5px", fontWeight: 800 }}
        >
          Open Dashboard <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
const platformLinks: { label: string; sectionId: string }[] = [
  { label: "Dashboard",          sectionId: "section-home" },
  { label: "AI Detection",       sectionId: "section-features" },
  { label: "Incident Reporting", sectionId: "section-features" },
  { label: "Worker Management",  sectionId: "section-features" },
  { label: "Equipment Tracking", sectionId: "section-features" },
];

const companyLinks: { label: string; href: string }[] = [
  { label: "About Us",     href: "https://www.caterpillar.com/en/company.html" },
  { label: "Careers",      href: "https://www.caterpillar.com/en/careers.html" },
  { label: "Case Studies", href: "https://www.caterpillar.com/en/news/customer-stories.html" },
  { label: "Blog",         href: "https://www.caterpillar.com/en/news.html" },
  { label: "Press",        href: "https://www.caterpillar.com/en/news/press-releases.html" },
];

const socialLinks = [
  { Icon: Twitter,  href: "https://twitter.com/caterpillarinc" },
  { Icon: Linkedin, href: "https://www.linkedin.com/company/caterpillar-inc-/" },
  { Icon: Youtube,  href: "https://www.youtube.com/user/caterpillarinc" },
];

function Footer() {
  return (
    <footer id="section-contact" style={{ backgroundColor: "#1C1C1C" }} className="pt-14 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b" style={{ borderColor: "#2A2A2A" }}>
          {/* Brand */}
          <div>
            <button
              onClick={() => scrollTo("section-home")}
              className="flex items-center gap-2.5 mb-4"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-md" style={{ backgroundColor: "#F4C542" }}>
                <ShieldCheck size={16} style={{ color: "#1C1C1C" }} strokeWidth={2.5} />
              </div>
              <span style={{ color: "#FFFFFF", fontSize: "15px", fontWeight: 800 }}>
                SafeSite<span style={{ color: "#F4C542" }}> AI</span>
              </span>
            </button>
            <p style={{ color: "#555", fontSize: "12px", lineHeight: 1.8 }}>
              Industrial-grade safety intelligence for construction sites. Protecting workers with AI since 2021.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {socialLinks.map(({ Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
                  style={{ backgroundColor: "#242424" }}
                >
                  <Icon size={14} style={{ color: "#666" }} />
                </a>
              ))}
            </div>
          </div>

          {/* Platform — scroll to page sections */}
          <div>
            <p style={{ color: "#FFFFFF", fontSize: "11.5px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "14px" }}>Platform</p>
            {platformLinks.map(({ label, sectionId }) => (
              <button
                key={label}
                onClick={() => scrollTo(sectionId)}
                className="block mb-2.5 text-left transition-colors hover:!text-white w-full"
                style={{ color: "#555", fontSize: "12.5px" }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Company — Caterpillar real URLs */}
          <div>
            <p style={{ color: "#FFFFFF", fontSize: "11.5px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "14px" }}>Company</p>
            {companyLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block mb-2.5 transition-colors hover:text-white"
                style={{ color: "#555", fontSize: "12.5px" }}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p style={{ color: "#FFFFFF", fontSize: "11.5px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "14px" }}>Contact</p>
            {[
              { Icon: MapPin, text: "500 Industrial Blvd, Suite 200\nHouston, TX 77002", href: null },
              { Icon: Phone, text: "+1 (800) 942-2400", href: "tel:+18009422400" },
              { Icon: Mail,  text: "safety@safesiteai.com", href: "mailto:safety@safesiteai.com" },
            ].map(({ Icon, text, href }) => (
              <div key={text} className="flex items-start gap-2.5 mb-4">
                <Icon size={13} style={{ color: "#F4C542", marginTop: "2px", flexShrink: 0 }} />
                {href ? (
                  <a href={href} className="transition-colors hover:text-white" style={{ color: "#555", fontSize: "12px", lineHeight: 1.6 }}>{text}</a>
                ) : (
                  <span style={{ color: "#555", fontSize: "12px", lineHeight: 1.6, whiteSpace: "pre-line" }}>{text}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-7">
          <p style={{ color: "#444", fontSize: "11.5px" }}>
            © 2026 SafeSite AI. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {[
              { label: "Accessibility Statement", href: "https://www.caterpillar.com/en/accessibility.html" },
              { label: "Privacy Policy",          href: "https://www.caterpillar.com/en/privacy-information-center.html" },
              { label: "Terms of Use",            href: "https://www.caterpillar.com/en/legal-notices-for-caterpillar-websites.html" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                style={{ color: "#444", fontSize: "11.5px" }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Landing page root ─────────────────────────────────────────────────────────
export function LandingPage({ onEnterDashboard }: { onEnterDashboard: () => void }) {
  return (
    <div className="w-full" style={{ backgroundColor: "#F8F9FA" }}>
      <LandingNav onEnterDashboard={onEnterDashboard} />
      <Hero onEnterDashboard={onEnterDashboard} />
      <CapabilitiesSection onEnterDashboard={onEnterDashboard} />
      <WhyChooseUs />
      <CTABand onEnterDashboard={onEnterDashboard} />
      <Footer />
    </div>
  );
}
