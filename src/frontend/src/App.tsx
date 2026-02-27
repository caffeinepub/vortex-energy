import { useState, useEffect, useRef, FormEvent } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Flavor {
  id: string;
  name: string;
  description: string;
  image: string;
  color: string;
  glowColor: string;
  glowColorA: string;
  glowColorB: string;
}

interface ShopProduct extends Flavor {
  priceUnit: string;
  pricePack: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const FLAVORS: Flavor[] = [
  {
    id: "blueberry-storm",
    name: "Blueberry Storm",
    description: "Deep berry intensity with a cool electric finish",
    image: "/assets/generated/vortex-blueberry-storm.dim_600x800.png",
    color: "#4A90E2",
    glowColor: "rgba(74,144,226,0.35)",
    glowColorA: "rgba(74,144,226,0.5)",
    glowColorB: "rgba(74,144,226,0.15)",
  },
  {
    id: "mango-fury",
    name: "Mango Fury",
    description: "Tropical mango heat for relentless energy",
    image: "/assets/generated/vortex-mango-fury.dim_600x800.png",
    color: "#FF8C00",
    glowColor: "rgba(255,140,0,0.35)",
    glowColorA: "rgba(255,140,0,0.5)",
    glowColorB: "rgba(255,140,0,0.15)",
  },
  {
    id: "grape-shock",
    name: "Grape Shock",
    description: "Bold grape voltage that hits hard and fast",
    image: "/assets/generated/vortex-grape-shock.dim_600x800.png",
    color: "#9B30FF",
    glowColor: "rgba(155,48,255,0.35)",
    glowColorA: "rgba(155,48,255,0.5)",
    glowColorB: "rgba(155,48,255,0.15)",
  },
  {
    id: "lime-charge",
    name: "Lime Charge",
    description: "Crisp citrus surge for maximum charge",
    image: "/assets/generated/vortex-lime-charge.dim_600x800.png",
    color: "#39FF14",
    glowColor: "rgba(57,255,20,0.35)",
    glowColorA: "rgba(57,255,20,0.5)",
    glowColorB: "rgba(57,255,20,0.15)",
  },
];

const SHOP_PRODUCTS: ShopProduct[] = FLAVORS.map((f) => ({
  ...f,
  priceUnit: "₹100",
  pricePack: "₹999",
}));

const STATS = [
  { id: "caffeine", value: "300mg", label: "Caffeine", sub: "Per Can" },
  { id: "sugar", value: "0g", label: "Sugar", sub: "No Crash" },
  { id: "recyclable", value: "100%", label: "Recyclable", sub: "Packaging" },
  { id: "youth", value: "#1", label: "Youth", sub: "Energy Brand" },
];

const CORE_VALUES = [
  { id: "performance", icon: "⚡", label: "Performance", desc: "Maximum output every session" },
  { id: "focus", icon: "🎯", label: "Focus", desc: "Razor-sharp mental clarity" },
  { id: "sustainability", icon: "🌱", label: "Sustainability", desc: "Clean energy, clean planet" },
  { id: "innovation", icon: "🚀", label: "Innovation", desc: "Science-backed formulation" },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Flavors", href: "#flavors" },
  { label: "Shop", href: "#shop" },
  { label: "About", href: "#about" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Contact", href: "#contact" },
];

const PARTICLE_DATA = [
  { id: "p1", top: "15%", left: "8%", delay: "0s", duration: "8s", opacity: 0.55 },
  { id: "p2", top: "72%", left: "5%", delay: "2s", duration: "10s", opacity: 0.4 },
  { id: "p3", top: "28%", left: "89%", delay: "1s", duration: "7s", opacity: 0.5 },
  { id: "p4", top: "78%", left: "91%", delay: "3s", duration: "9s", opacity: 0.35 },
  { id: "p5", top: "48%", left: "14%", delay: "4s", duration: "11s", opacity: 0.3 },
  { id: "p6", top: "20%", left: "78%", delay: "0.5s", duration: "6s", opacity: 0.45 },
];

const SOCIAL_LINKS = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://instagram.com",
    svgPath:
      "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    id: "twitter",
    label: "X / Twitter",
    href: "https://twitter.com",
    svgPath:
      "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 5.896zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://youtube.com",
    svgPath:
      "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://tiktok.com",
    svgPath:
      "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  },
];

const SUSTAINABILITY_CARDS = [
  { id: "recyclable", icon: "♻️", stat: "100%", label: "Recyclable Cans", desc: "Every can fully recyclable" },
  { id: "carbon", icon: "🌍", stat: "2027", label: "Carbon Neutral", desc: "Net zero emissions target" },
  { id: "inks", icon: "💚", stat: "0", label: "Toxic Inks", desc: "Plant-based ink printing" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function scrollToSection(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function LightningParticle({ particleId, style }: { particleId: string; style: React.CSSProperties }) {
  return (
    <span
      aria-hidden="true"
      data-particle={particleId}
      className="absolute text-xl pointer-events-none select-none"
      style={{ color: "#00BFFF", textShadow: "0 0 8px #00BFFF, 0 0 20px rgba(0,191,255,0.5)", ...style }}
    >
      ⚡
    </span>
  );
}

/** Glowing hairline divider between sections */
function SectionDivider({ variant = "blue" }: { variant?: "blue" | "red" }) {
  return (
    <div
      aria-hidden="true"
      className={variant === "red" ? "section-divider-red" : "section-divider"}
    />
  );
}

// ─── Navigation ──────────────────────────────────────────────────────────────

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(10,10,15,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,191,255,0.12)" : "none",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleNavClick("#home")}
          className="flex items-center gap-2 focus:outline-none"
          aria-label="VORTEX Home"
        >
          <img
            src="/assets/generated/vortex-logo-transparent.dim_400x150.png"
            alt="VORTEX logo"
            className="h-9 w-auto object-contain"
          />
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-200"
                style={{ color: "#8A92A8", fontFamily: "'Space Grotesk', sans-serif" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "#F0F4FF"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "#8A92A8"; }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <button
            type="button"
            onClick={() => handleNavClick("#shop")}
            className="btn-glow-blue px-5 py-2 text-xs font-bold uppercase tracking-[0.15em] rounded-sm"
          >
            Shop Now
          </button>
        </div>

        <button
          type="button"
          className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <span aria-hidden="true" className="block h-0.5 w-6 bg-white transition-all duration-300"
            style={{ transform: mobileOpen ? "rotate(45deg) translateY(8px)" : "none" }} />
          <span aria-hidden="true" className="block h-0.5 w-6 bg-white transition-all duration-300"
            style={{ opacity: mobileOpen ? 0 : 1 }} />
          <span aria-hidden="true" className="block h-0.5 w-6 bg-white transition-all duration-300"
            style={{ transform: mobileOpen ? "rotate(-45deg) translateY(-8px)" : "none" }} />
        </button>
      </nav>

      <div
        className="md:hidden transition-all duration-300 overflow-hidden"
        style={{
          maxHeight: mobileOpen ? "400px" : "0",
          background: "rgba(10,10,15,0.98)",
          borderBottom: mobileOpen ? "1px solid rgba(0,191,255,0.12)" : "none",
        }}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left text-sm font-semibold tracking-widest uppercase py-2 border-b border-white/5"
                style={{ color: "#8A92A8" }}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => handleNavClick("#shop")}
              className="btn-glow-blue w-full py-3 text-xs font-bold uppercase tracking-widest rounded mt-2"
            >
              Shop Now
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
// FIX 1: Establish dramatic type hierarchy — support line small, hero line massive

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/vortex-hero-banner.dim_1400x800.jpg')" }}
      />

      {/* Dark base overlay */}
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(10,10,15,0.75) 0%, rgba(5,5,10,0.6) 40%, rgba(10,10,15,0.85) 100%)" }} />

      {/* Ambient center glow — FIX 3: more perceptible radial */}
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(0,191,255,0.13) 0%, rgba(0,80,180,0.06) 50%, transparent 75%)" }} />

      {/* Bottom vignette */}
      <div className="absolute bottom-0 left-0 right-0 h-48"
        style={{ background: "linear-gradient(to top, #0A0A0F 0%, transparent 100%)" }} />

      {/* Floating particles */}
      {PARTICLE_DATA.map((p) => (
        <LightningParticle
          key={p.id}
          particleId={p.id}
          style={{ top: p.top, left: p.left, opacity: p.opacity,
            animation: `float ${p.duration} ease-in-out ${p.delay} infinite` }}
        />
      ))}

      {/* Content — FIX 1: Staggered hierarchy */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto w-full">

        {/* Eyebrow pill — refined treatment */}
        <div className="flex justify-center mb-7 animate-slide-up" style={{ animationDelay: "0s" }}>
          <span className="hero-eyebrow">
            <span aria-hidden="true">⚡</span>
            Performance Energy Drink
          </span>
        </div>

        {/* Support line — deliberately restrained: ~40% of hero size */}
        <div
          className="font-display animate-slide-up"
          style={{
            fontSize: "clamp(2rem, 5.5vw, 52px)",
            color: "rgba(200,210,230,0.75)",
            letterSpacing: "0.28em",
            lineHeight: 1,
            marginBottom: "0.15em",
            animationDelay: "0.1s",
          }}
        >
          UNLEASH THE
        </div>

        {/* Hero headline — MASSIVE, gradient treatment */}
        <h1
          className="font-display animate-slide-up text-gradient-blue"
          style={{
            fontSize: "clamp(5.5rem, 17vw, 160px)",
            lineHeight: 0.88,
            letterSpacing: "0.01em",
            marginBottom: "0.2em",
            animationDelay: "0.18s",
          }}
        >
          STORM
        </h1>
        <h1
          className="font-display animate-slide-up"
          style={{
            fontSize: "clamp(2.8rem, 7.5vw, 72px)",
            color: "#F0F4FF",
            lineHeight: 1,
            letterSpacing: "0.1em",
            marginBottom: "2rem",
            animationDelay: "0.26s",
          }}
        >
          OF FLAVOR
        </h1>

        {/* Subtext */}
        <p
          className="animate-slide-up"
          style={{
            fontSize: "clamp(0.7rem, 1.4vw, 0.85rem)",
            color: "#8A92A8",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            fontWeight: 500,
            marginBottom: "2.5rem",
            animationDelay: "0.35s",
          }}
        >
          Performance &nbsp;·&nbsp; Focus &nbsp;·&nbsp; Flavor &nbsp;·&nbsp; No Crash
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up"
          style={{ animationDelay: "0.45s" }}
        >
          <button
            type="button"
            onClick={() => scrollToSection("#shop")}
            className="btn-glow-blue px-10 py-4 text-sm font-bold uppercase tracking-[0.15em] rounded-sm min-w-48"
          >
            Shop Now
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("#flavors")}
            className="btn-outline-white px-10 py-4 text-sm font-bold uppercase tracking-[0.15em] rounded-sm min-w-48"
          >
            Explore Flavors
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-scroll-bounce"
      >
        <svg width="18" height="26" viewBox="0 0 18 26" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="16" height="24" rx="8" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
          <rect x="7.5" y="5" width="3" height="6" rx="1.5" fill="#00BFFF" opacity="0.9" />
        </svg>
        <span className="text-white/25 font-medium" style={{ fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>Scroll</span>
      </div>
    </section>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────
// FIX 3: Much stronger neon treatment on numbers, atmospheric depth

function StatsBar() {
  return (
    <>
      <SectionDivider />
      <section
        aria-label="Key statistics"
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0C0C14 0%, #0A0A0F 100%)" }}
      >
        {/* Ambient underlight */}
        <div aria-hidden="true" className="section-atmosphere-blue" />

        {/* Grid lines */}
        <div aria-hidden="true" className="absolute inset-0"
          style={{
            backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 25%, rgba(0,191,255,0.025) 25%, rgba(0,191,255,0.025) calc(25% + 1px))",
            opacity: 1,
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.id}
                className="flex flex-col items-center justify-center py-6 px-4 text-center"
                style={{
                  borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                }}
              >
                <div className="stat-number" style={{ fontSize: "clamp(2.8rem, 5vw, 4.5rem)" }}>
                  {stat.value}
                </div>
                <div className="font-display tracking-widest mt-1" style={{ color: "#F0F4FF", fontSize: "0.95rem", letterSpacing: "0.12em" }}>
                  {stat.label}
                </div>
                <div style={{ color: "#505868", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", marginTop: "2px" }}>
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />
    </>
  );
}

// ─── Flavors Section ──────────────────────────────────────────────────────────
// FIX 2: Gradient-border cards with proper resting shadow + flavor-colored border on hover

function FlavorCard({ flavor }: { flavor: Flavor }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className={`card-flavor-border card-ambient overflow-hidden${hovered ? " hovered" : ""}`}
      style={{
        background: "rgba(12,12,20,0.8)",
        // Flavor-color CSS vars for the pseudo-element gradient
        ["--flavor-color-a" as string]: flavor.glowColorA,
        ["--flavor-color-b" as string]: flavor.glowColorB,
        transform: hovered ? "translateY(-10px) scale(1.015)" : "translateY(0) scale(1)",
        boxShadow: hovered
          ? `0 40px 80px rgba(0,0,0,0.6), 0 0 60px ${flavor.glowColor}`
          : "0 2px 16px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)",
        transition: "all 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Can image */}
      <div className="relative flex items-center justify-center overflow-hidden" style={{ height: "300px" }}>
        {/* Bottom glow pool */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-40 transition-opacity duration-500"
          style={{
            background: `radial-gradient(ellipse 70% 70% at 50% 100%, ${flavor.glowColor} 0%, transparent 70%)`,
            opacity: hovered ? 1 : 0.35,
          }}
        />
        <img
          src={flavor.image}
          alt={`VORTEX ${flavor.name} energy drink can`}
          loading="lazy"
          className="relative z-10 h-60 w-auto object-contain"
          style={{
            transform: hovered ? "scale(1.1) translateY(-10px)" : "scale(1) translateY(0)",
            filter: hovered
              ? `drop-shadow(0 24px 32px ${flavor.glowColor}) brightness(1.05)`
              : `drop-shadow(0 8px 12px rgba(0,0,0,0.4))`,
            transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1), filter 0.5s ease",
          }}
        />
      </div>

      {/* Info */}
      <div className="p-6 pt-4">
        <div
          className="h-px mb-4"
          style={{
            background: `linear-gradient(90deg, ${flavor.color}60, transparent)`,
          }}
        />
        <h3
          className="font-display mb-2"
          style={{ color: flavor.color, letterSpacing: "0.06em", fontSize: "1.7rem", lineHeight: 1 }}
        >
          {flavor.name}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "#6A7485", lineHeight: 1.6 }}>
          {flavor.description}
        </p>
        <div
          className="flex items-center gap-2 mt-4 text-xs font-semibold uppercase tracking-widest"
          style={{
            color: flavor.color,
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateX(0)" : "translateX(-8px)",
            transition: "opacity 0.3s ease, transform 0.3s ease",
          }}
        >
          <span>Explore</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </article>
  );
}

function FlavorsSection() {
  return (
    <>
      <section id="flavors" className="relative py-28 px-6 overflow-hidden" style={{ background: "#0A0A0F" }}>
        {/* FIX 3: Per-section atmosphere */}
        <div aria-hidden="true" className="section-atmosphere-blue" />

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-[0.35em] uppercase mb-5" style={{ color: "#00BFFF" }}>
              ⚡ Choose Your Weapon
            </p>
            <h2 className="font-display" style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", letterSpacing: "0.04em", lineHeight: 0.95 }}>
              <span style={{ color: "#F0F4FF" }}>PICK YOUR </span>
              <span style={{ color: "#00BFFF", textShadow: "0 0 40px rgba(0,191,255,0.5), 0 0 80px rgba(0,191,255,0.2)" }}>STORM</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FLAVORS.map((flavor) => (
              <FlavorCard key={flavor.id} flavor={flavor} />
            ))}
          </div>
        </div>
      </section>
      <SectionDivider variant="red" />
    </>
  );
}

// ─── Shop Section ─────────────────────────────────────────────────────────────
// FIX 2: Gradient-border shop cards, resting ambient shadow

function ShopCard({ product }: { product: ShopProduct }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <article
      className="card-gradient-border card-ambient overflow-hidden"
      style={{
        background: "rgba(13,13,20,0.9)",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 32px 64px rgba(0,0,0,0.5), 0 0 40px rgba(0,191,255,0.07)"
          : "0 2px 16px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.04)",
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="relative flex items-center justify-center"
        style={{
          height: "210px",
          background: `radial-gradient(ellipse 70% 70% at 50% 100%, ${product.glowColor} 0%, transparent 70%)`,
        }}
      >
        <img
          src={product.image}
          alt={`VORTEX ${product.name} energy drink`}
          loading="lazy"
          className="h-44 w-auto object-contain"
          style={{
            transform: hovered ? "scale(1.07) translateY(-6px)" : "scale(1)",
            filter: hovered
              ? `drop-shadow(0 12px 24px ${product.glowColor}) brightness(1.05)`
              : `drop-shadow(0 4px 8px rgba(0,0,0,0.3))`,
            transition: "transform 0.45s cubic-bezier(0.16,1,0.3,1), filter 0.45s ease",
          }}
        />
      </div>

      <div className="p-5">
        {/* Color separator */}
        <div className="h-px mb-4" style={{ background: `linear-gradient(90deg, ${product.color}50, transparent)` }} />

        <h3 className="font-display mb-1" style={{ color: product.color, letterSpacing: "0.05em", fontSize: "1.5rem", lineHeight: 1 }}>
          {product.name}
        </h3>
        <p className="text-xs mb-4 leading-relaxed" style={{ color: "#505868" }}>
          {product.description}
        </p>

        <div className="flex items-baseline gap-2 mb-5">
          <span className="font-display" style={{ color: "#F0F4FF", fontSize: "2rem", letterSpacing: "0.02em" }}>
            {product.priceUnit}
          </span>
          <span className="text-xs" style={{ color: "#505868" }}>/can</span>
          <span className="ml-auto text-xs font-semibold" style={{ color: "#00BFFF" }}>
            {product.pricePack} / 12-pack
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            className="btn-glow-blue w-full py-3 text-xs font-bold uppercase tracking-[0.15em] rounded-sm"
          >
            Buy Now
          </button>
          <button
            type="button"
            onClick={handleAddToCart}
            className="btn-outline-white w-full py-3 text-xs font-bold uppercase tracking-[0.15em] rounded-sm"
          >
            {added ? "✓ Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

function ShopSection() {
  return (
    <>
      <section id="shop" className="relative py-28 px-6 overflow-hidden" style={{ background: "#0D0D15" }}>
        <div aria-hidden="true" className="section-atmosphere-red" />

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-[0.35em] uppercase mb-5" style={{ color: "#FF2020" }}>
              🛒 Official Store
            </p>
            <h2 className="font-display" style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", letterSpacing: "0.04em", lineHeight: 0.95 }}>
              <span style={{ color: "#F0F4FF" }}>FUEL YOUR </span>
              <span style={{ color: "#FF2020", textShadow: "0 0 40px rgba(255,32,32,0.5), 0 0 80px rgba(255,32,32,0.2)" }}>GAME</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SHOP_PRODUCTS.map((product) => (
              <ShopCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />
    </>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <>
      <section id="about" className="relative py-28 px-6 overflow-hidden" style={{ background: "#0A0A0F" }}>
        {/* FIX 3: Left-side ambient glow, more prominent */}
        <div aria-hidden="true" className="absolute -left-24 top-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none rounded-full"
          style={{ background: "radial-gradient(circle, rgba(0,191,255,0.09) 0%, transparent 70%)", filter: "blur(40px)" }} />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

            {/* Text side */}
            <div>
              <p className="text-xs font-semibold tracking-[0.35em] uppercase mb-6" style={{ color: "#00BFFF" }}>
                ⚡ Our Story
              </p>
              <h2 className="font-display leading-none mb-8" style={{ letterSpacing: "0.03em" }}>
                <span style={{ color: "rgba(200,210,230,0.6)", fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "0.2em" }}>BORN FROM</span>
                <br />
                <span className="text-gradient-blue" style={{ fontSize: "clamp(4rem, 9vw, 8rem)", lineHeight: 0.9 }}>THE STORM</span>
              </h2>
              <p className="text-base leading-loose mb-10" style={{ color: "#6A7485", maxWidth: "520px", lineHeight: 1.8 }}>
                VORTEX was engineered for those who refuse to slow down. Whether you&apos;re pushing
                your limits in the gym, grinding through late-night sessions, or dominating the
                competition — VORTEX delivers clean, powerful energy when you need it most.
                No shortcuts. No compromises. Pure performance.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {CORE_VALUES.map((val) => (
                  <div key={val.id} className="glass-card rounded-xl p-5">
                    <div aria-hidden="true" className="text-xl mb-2">{val.icon}</div>
                    <h3 className="font-display text-xl mb-1" style={{ color: "#00BFFF", letterSpacing: "0.06em" }}>
                      {val.label}
                    </h3>
                    <p className="text-xs leading-relaxed" style={{ color: "#505868" }}>
                      {val.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual side */}
            <div className="relative flex items-center justify-center" style={{ minHeight: "420px" }}>
              {/* Rings */}
              <div aria-hidden="true" className="absolute w-72 h-72 rounded-full"
                style={{ border: "1px solid rgba(0,191,255,0.12)", boxShadow: "0 0 80px rgba(0,191,255,0.06) inset" }} />
              <div aria-hidden="true" className="absolute w-96 h-96 rounded-full"
                style={{ border: "1px solid rgba(0,191,255,0.06)" }} />
              <div aria-hidden="true" className="absolute w-[480px] h-[480px] rounded-full"
                style={{ border: "1px solid rgba(0,191,255,0.03)" }} />

              {/* Can duo */}
              <div className="relative z-10 flex gap-6 items-end pb-8">
                {FLAVORS.slice(0, 2).map((flavor, i) => (
                  <img
                    key={flavor.id}
                    src={flavor.image}
                    alt={`VORTEX ${flavor.name}`}
                    loading="lazy"
                    className="w-32 md:w-40 object-contain animate-float"
                    style={{
                      animationDelay: `${i * 0.9}s`,
                      filter: `drop-shadow(0 24px 48px ${flavor.glowColor})`,
                      transform: i === 0 ? "rotate(-10deg)" : "rotate(10deg)",
                      marginBottom: i === 0 ? "0" : "32px",
                    }}
                  />
                ))}
              </div>

              {/* Tagline overlay */}
              <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 text-center py-5"
                style={{ background: "linear-gradient(to top, rgba(10,10,15,0.9) 0%, transparent 100%)" }}>
                <p className="font-display" style={{ color: "#00BFFF", letterSpacing: "0.15em", fontSize: "1.1rem",
                  textShadow: "0 0 20px rgba(0,191,255,0.4)" }}>
                  UNLEASH THE STORM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SectionDivider variant="red" />
    </>
  );
}

// ─── Sustainability Section ───────────────────────────────────────────────────

function SustainabilitySection() {
  return (
    <>
      <section id="sustainability" className="relative py-36 px-6 overflow-hidden" style={{ minHeight: "600px" }}>
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/generated/vortex-sustainability.dim_800x600.jpg')" }} />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(8,10,8,0.94) 0%, rgba(8,16,8,0.85) 50%, rgba(8,10,8,0.96) 100%)" }} />

        {/* Green atmosphere */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(57,255,20,0.05) 0%, transparent 70%)" }} />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-[0.35em] uppercase mb-5" style={{ color: "#39FF14" }}>
              🌱 Eco Conscious
            </p>
            <h2 className="font-display mb-6" style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", letterSpacing: "0.04em", lineHeight: 0.95 }}>
              <span style={{ color: "rgba(200,220,200,0.7)", fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "0.2em", display: "block", marginBottom: "0.1em" }}>POWER THE</span>
              <span style={{ color: "#39FF14", textShadow: "0 0 40px rgba(57,255,20,0.5), 0 0 80px rgba(57,255,20,0.2)", display: "block" }}>PLANET</span>
            </h2>
            <p className="text-base max-w-xl mx-auto leading-relaxed" style={{ color: "#6A7485", lineHeight: 1.8 }}>
              High energy shouldn&apos;t cost the earth. VORTEX cans are made from recycled aluminum
              and printed with plant-based inks. We&apos;re committed to a cleaner planet.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SUSTAINABILITY_CARDS.map((card) => (
              <div key={card.id}
                className="glass-card rounded-2xl p-8 text-center"
                style={{ borderColor: "rgba(57,255,20,0.12)" }}
              >
                <div aria-hidden="true" className="text-4xl mb-4">{card.icon}</div>
                <div className="font-display mb-2"
                  style={{ color: "#39FF14", textShadow: "0 0 20px rgba(57,255,20,0.4)", letterSpacing: "0.04em", fontSize: "3rem" }}>
                  {card.stat}
                </div>
                <h3 className="font-semibold text-base mb-1" style={{ color: "#F0F4FF" }}>{card.label}</h3>
                <p className="text-xs" style={{ color: "#505868" }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />
    </>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────

function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden" style={{ background: "#0D0D15" }}>
      <div aria-hidden="true" className="section-atmosphere-bottom-blue" />

      <div className="relative max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold tracking-[0.35em] uppercase mb-5" style={{ color: "#00BFFF" }}>
            ⚡ Reach Out
          </p>
          <h2 className="font-display" style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", letterSpacing: "0.04em", lineHeight: 0.95 }}>
            <span style={{ color: "#F0F4FF" }}>GET IN </span>
            <span style={{ color: "#00BFFF", textShadow: "0 0 40px rgba(0,191,255,0.5), 0 0 80px rgba(0,191,255,0.2)" }}>THE ZONE</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Info column */}
          <div className="flex flex-col gap-6">
            <div className="glass-card rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <span aria-hidden="true" className="text-lg">📧</span>
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#505868" }}>Email</span>
              </div>
              <a href="mailto:contact@vortexenergy.com"
                className="text-base font-semibold transition-all hover:text-vortex-blue"
                style={{ color: "#F0F4FF" }}>
                contact@vortexenergy.com
              </a>
            </div>

            <div className="glass-card rounded-xl p-6">
              <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#505868" }}>
                Follow the Storm
              </p>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-11 h-11 rounded-lg transition-all duration-250"
                    style={{
                      background: "rgba(0,191,255,0.07)",
                      border: "1px solid rgba(0,191,255,0.15)",
                      color: "#4A8EAA",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(0,191,255,0.15)";
                      e.currentTarget.style.borderColor = "rgba(0,191,255,0.4)";
                      e.currentTarget.style.color = "#00BFFF";
                      e.currentTarget.style.boxShadow = "0 0 16px rgba(0,191,255,0.25)";
                      e.currentTarget.style.transform = "translateY(-3px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(0,191,255,0.07)";
                      e.currentTarget.style.borderColor = "rgba(0,191,255,0.15)";
                      e.currentTarget.style.color = "#4A8EAA";
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.style.transform = "none";
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path d={social.svgPath} />
                    </svg>
                    <span className="sr-only">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-xl p-6 flex items-center gap-4"
              style={{
                background: "linear-gradient(135deg, rgba(0,191,255,0.07) 0%, rgba(255,32,32,0.04) 100%)",
                border: "1px solid rgba(0,191,255,0.12)",
              }}>
              <span aria-hidden="true" className="animate-lightning-flicker" style={{ fontSize: "2.5rem" }}>⚡</span>
              <div>
                <p className="font-display" style={{ color: "#00BFFF", letterSpacing: "0.1em", fontSize: "1.4rem" }}>
                  VORTEX ENERGY
                </p>
                <p className="text-xs" style={{ color: "#505868", letterSpacing: "0.1em" }}>
                  Unleash the Storm of Flavor
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="glass-card rounded-xl p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
                <div aria-hidden="true" className="text-5xl animate-lightning-flicker">⚡</div>
                <h3 className="font-display text-3xl" style={{ color: "#00BFFF", letterSpacing: "0.06em" }}>
                  MESSAGE SENT!
                </h3>
                <p style={{ color: "#6A7485" }}>
                  We&apos;ll get back to you faster than a lightning bolt.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                {[
                  { id: "contact-name", label: "Name", type: "text", key: "name" as const, placeholder: "Your name" },
                  { id: "contact-email", label: "Email", type: "email", key: "email" as const, placeholder: "your@email.com" },
                ].map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} className="block text-xs font-semibold uppercase tracking-widest mb-2"
                      style={{ color: "#505868" }}>
                      {field.label}
                    </label>
                    <input
                      id={field.id}
                      type={field.type}
                      required
                      value={formState[field.key]}
                      onChange={(e) => setFormState((p) => ({ ...p, [field.key]: e.target.value }))}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3 rounded-lg text-sm focus:outline-none"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "#F0F4FF",
                        transition: "border-color 0.2s, box-shadow 0.2s",
                      }}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(0,191,255,0.4)";
                        e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,191,255,0.08)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: "#505868" }}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Tell us what you need..."
                    className="w-full px-4 py-3 rounded-lg text-sm focus:outline-none resize-none"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#F0F4FF",
                      transition: "border-color 0.2s, box-shadow 0.2s",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "rgba(0,191,255,0.4)";
                      e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,191,255,0.08)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  />
                </div>
                <button type="submit"
                  className="btn-glow-blue w-full py-4 text-xs font-bold uppercase tracking-[0.18em] rounded-sm mt-1">
                  Send Message ⚡
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      className="relative py-16 px-6 overflow-hidden"
      style={{ background: "#060608", borderTop: "1px solid rgba(255,255,255,0.05)" }}
    >
      {/* Top glow hairline */}
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
          <div>
            <img
              src="/assets/generated/vortex-logo-transparent.dim_400x150.png"
              alt="VORTEX Energy Drink"
              className="h-10 w-auto object-contain mb-3 opacity-90"
            />
            <p className="text-xs" style={{ color: "#505868", letterSpacing: "0.12em" }}>
              Unleash the Storm of Flavor.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.href)}
                    className="text-xs font-medium uppercase tracking-widest transition-colors duration-200"
                    style={{ color: "#505868" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "#F0F4FF"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "#505868"; }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="h-px mb-8" style={{ background: "rgba(255,255,255,0.04)" }} />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "#3A404E" }}>
            © 2026 VORTEX Energy. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "#3A404E" }}>
            Built with{" "}
            <span role="img" aria-label="love" style={{ color: "#FF4060" }}>♥</span>{" "}
            using{" "}
            <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer"
              className="transition-colors hover:text-white"
              style={{ color: "#00BFFF" }}>
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const appRef = useRef<HTMLDivElement>(null);

  return (
    <div className="dark" ref={appRef}>
      <Navigation />
      <main>
        <HeroSection />
        <StatsBar />
        <FlavorsSection />
        <ShopSection />
        <AboutSection />
        <SustainabilitySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
