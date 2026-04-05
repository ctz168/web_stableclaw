"use client";

import React, { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MessageSquare,
  Brain,
  Puzzle,
  Shield,
  Rocket,
  Server,
  Github,
  ChevronDown,
  Globe,
  Terminal,
  Copy,
  Check,
  Star,
  ExternalLink,
} from "lucide-react";
import { motion } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";

/* ─── Animation Variants ─── */
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ─── Feature Icon Map ─── */
function FeatureIcon({ icon, className }: { icon: string; className?: string }) {
  const props = { className: className || "w-6 h-6" };
  switch (icon) {
    case "message":
      return <MessageSquare {...props} />;
    case "brain":
      return <Brain {...props} />;
    case "puzzle":
      return <Puzzle {...props} />;
    case "shield":
      return <Shield {...props} />;
    case "rocket":
      return <Rocket {...props} />;
    case "server":
      return <Server {...props} />;
    default:
      return <Star {...props} />;
  }
}

/* ─── Copy Button ─── */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback */
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 p-1.5 rounded-md transition-colors hover:bg-white/20 dark:hover:bg-white/10"
      aria-label="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-4 h-4 text-green-600" />
      ) : (
        <Copy className="w-4 h-4 opacity-60" />
      )}
    </button>
  );
}

/* ─── Testimonial Card ─── */
function TestimonialCard({
  quote,
  author,
}: {
  quote: string;
  author: string;
}) {
  return (
    <div className="flex-shrink-0 w-[340px] sm:w-[400px] p-5 rounded-2xl bg-claude-card hover:bg-claude-card-hover border border-claude-border/50 transition-all duration-300">
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className="w-3.5 h-3.5 fill-current text-amber-400"
          />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-claude-text-secondary line-clamp-5 mb-3">
        &ldquo;{quote}&rdquo;
      </p>
      <span className="text-xs font-medium text-claude-accent">{author}</span>
    </div>
  );
}

/* ─── Nav ─── */
function Navbar() {
  const { locale, setLocale, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.install, href: "#install" },
    { label: t.nav.community, href: "#testimonials" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-claude-bg/80 dark:bg-claude-bg/80 backdrop-blur-xl border-b border-claude-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-claude-accent flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5 text-white"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 3C8 3 5 7 5 11c0 3 2 6 5 7v2h4v-2c3-1 5-4 5-7 0-4-3-8-7-8z" />
                <path d="M3 9c-2-1-2 3 0 4" />
                <path d="M21 9c2-1 2 3 0 4" />
              </svg>
            </div>
            <span className="text-lg font-bold text-claude-text tracking-tight">
              Stable<span className="text-claude-accent">Claw</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm text-claude-text-secondary hover:text-claude-text rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <button
              onClick={() => setLocale(locale === "en" ? "zh" : "en")}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-claude-text-secondary hover:text-claude-text rounded-lg border border-transparent hover:border-claude-border/60 transition-all"
              aria-label="Switch language"
            >
              <Globe className="w-4 h-4" />
              <span className="font-medium">{locale === "en" ? "EN" : "中文"}</span>
            </button>

            {/* GitHub */}
            <a
              href="https://github.com/ctz168/stableclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm text-claude-text-secondary hover:text-claude-text rounded-lg border border-transparent hover:border-claude-border/60 transition-all"
            >
              <Github className="w-4 h-4" />
              <span className="font-medium">{t.nav.github}</span>
            </a>

            {/* CTA */}
            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex bg-claude-accent hover:bg-claude-accent-hover text-white border-0 rounded-lg"
            >
              <a href="#install">
                <Terminal className="w-4 h-4 mr-1.5" />
                {t.nav.install}
              </a>
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-claude-text-secondary hover:text-claude-text rounded-lg"
              aria-label="Toggle menu"
            >
              <div className="w-5 flex flex-col gap-1">
                <span
                  className={`block h-[1.5px] bg-current transition-all duration-300 ${
                    mobileOpen ? "rotate-45 translate-y-[5px]" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] bg-current transition-all duration-300 ${
                    mobileOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] bg-current transition-all duration-300 ${
                    mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4 border-t border-claude-border/50 mt-2 pt-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm text-claude-text-secondary hover:text-claude-text rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/ctz168/stableclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2.5 text-sm text-claude-text-secondary hover:text-claude-text rounded-lg transition-colors"
            >
              <Github className="w-4 h-4" />
              {t.nav.github}
            </a>
          </motion.div>
        )}
      </div>
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  const { t } = useI18n();

  const stats = [
    { label: t.hero.stats.channels, icon: MessageSquare },
    { label: t.hero.stats.models, icon: Brain },
    { label: t.hero.stats.plugins, icon: Puzzle },
    { label: t.hero.stats.openSource, icon: Github },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-claude-accent/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-amber-200/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-[300px] h-[300px] bg-gradient-to-bl from-claude-accent/5 to-transparent rounded-full blur-3xl" />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center"
      >
        {/* Badge */}
        <motion.div variants={fadeInUp} custom={0}>
          <Badge
            variant="secondary"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium border border-claude-border/50 bg-claude-card/80 backdrop-blur-sm text-claude-text-secondary"
          >
            <Shield className="w-3 h-3 text-claude-accent" />
            {t.hero.badge}
          </Badge>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={fadeInUp}
          custom={1}
          className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]"
        >
          {t.hero.titleLine1}{" "}
          <span className="text-gradient">{t.hero.titleHighlight}</span>
          <br />
          {t.hero.titleLine2}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeInUp}
          custom={2}
          className="mt-6 text-base sm:text-lg text-claude-text-secondary max-w-2xl mx-auto leading-relaxed"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeInUp}
          custom={3}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button
            asChild
            size="lg"
            className="bg-claude-accent hover:bg-claude-accent-hover text-white border-0 rounded-xl px-8 h-12 text-base font-medium shadow-lg shadow-claude-accent/20 hover:shadow-claude-accent/30 transition-all"
          >
            <a href="#install">
              <Rocket className="w-4 h-4 mr-2" />
              {t.hero.cta}
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-xl px-8 h-12 text-base font-medium border-claude-border hover:bg-claude-card"
          >
            <a
              href="https://github.com/ctz168/stableclaw"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4 mr-2" />
              {t.hero.github}
              <ExternalLink className="w-3 h-3 ml-1.5 opacity-60" />
            </a>
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeInUp}
          custom={4}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-claude-card/60 border border-claude-border/40"
            >
              <stat.icon className="w-5 h-5 text-claude-accent" />
              <span className="text-sm font-semibold text-claude-text">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={fadeInUp}
          custom={5}
          className="mt-16 mb-4"
        >
          <a
            href="#features"
            className="inline-flex items-center gap-1 text-xs text-claude-text-secondary hover:text-claude-accent transition-colors"
          >
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─── Features ─── */
function Features() {
  const { t } = useI18n();

  return (
    <section id="features" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} custom={0}>
            <Badge
              variant="secondary"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium border border-claude-border/50 bg-claude-card/80 text-claude-text-secondary"
            >
              <Star className="w-3 h-3 text-claude-accent" />
              {t.features.badge}
            </Badge>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            custom={1}
            className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            {t.features.title}{" "}
            <span className="text-gradient">{t.features.titleHighlight}</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            custom={2}
            className="mt-4 text-base sm:text-lg text-claude-text-secondary max-w-2xl mx-auto leading-relaxed"
          >
            {t.features.subtitle}
          </motion.p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {t.features.items.map((feature, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              custom={i}
              className="group relative p-6 rounded-2xl bg-claude-card border border-claude-border/50 hover:border-claude-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-claude-accent/5"
            >
              <div className="w-11 h-11 rounded-xl bg-claude-accent-light flex items-center justify-center mb-4 group-hover:bg-claude-accent group-hover:text-white transition-colors duration-300">
                <FeatureIcon
                  icon={feature.icon}
                  className="w-5 h-5 text-claude-accent group-hover:text-white transition-colors duration-300"
                />
              </div>
              <h3 className="text-lg font-semibold text-claude-text mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-claude-text-secondary leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Install ─── */
function Install() {
  const { t, locale } = useI18n();

  const winCmd =
    'powershell -c "irm https://raw.githubusercontent.com/ctz168/stableclaw/main/install/install.ps1 | iex"';
  const unixCmd =
    "curl -fsSL https://raw.githubusercontent.com/ctz168/stableclaw/main/install/install.sh | bash";

  return (
    <section id="install" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-t from-claude-accent/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} custom={0}>
            <Badge
              variant="secondary"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium border border-claude-border/50 bg-claude-card/80 text-claude-text-secondary"
            >
              <Terminal className="w-3 h-3 text-claude-accent" />
              {t.install.badge}
            </Badge>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            custom={1}
            className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            {t.install.title}{" "}
            <span className="text-gradient">{t.install.titleHighlight}</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            custom={2}
            className="mt-4 text-base sm:text-lg text-claude-text-secondary max-w-2xl mx-auto leading-relaxed"
          >
            {t.install.subtitle}
          </motion.p>
        </motion.div>

        {/* Install Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Windows */}
          <motion.div variants={fadeInUp} custom={0}>
            <div className="rounded-2xl bg-claude-card border border-claude-border/50 overflow-hidden">
              <div className="px-5 py-3 border-b border-claude-border/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#0078D4]" />
                  <span className="text-sm font-medium text-claude-text">
                    {t.install.windows}
                  </span>
                </div>
              </div>
              <div className="relative">
                <div className="code-block rounded-none border-0 border-b text-xs sm:text-sm">
                  {winCmd}
                </div>
                <CopyButton text={winCmd} />
              </div>
            </div>
          </motion.div>

          {/* macOS / Linux */}
          <motion.div variants={fadeInUp} custom={1}>
            <div className="rounded-2xl bg-claude-card border border-claude-border/50 overflow-hidden">
              <div className="px-5 py-3 border-b border-claude-border/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#333]" />
                  <span className="text-sm font-medium text-claude-text">
                    {t.install.macos}
                  </span>
                </div>
              </div>
              <div className="relative">
                <div className="code-block rounded-none border-b-0 text-xs sm:text-sm">
                  {unixCmd}
                </div>
                <CopyButton text={unixCmd} />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Post-Install */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          custom={2}
          className="mt-12 p-6 sm:p-8 rounded-2xl bg-claude-card border border-claude-border/50"
        >
          <h3 className="text-lg font-semibold text-claude-text mb-2">
            {t.install.config}
          </h3>
          <p className="text-sm text-claude-text-secondary leading-relaxed mb-5">
            {t.install.configDesc}
          </p>
          <div className="relative">
            <div className="code-block text-xs sm:text-sm">
              {locale === "en"
                ? "stableclaw onboard"
                : "# 运行交互式配置向导\nstableclaw onboard\n\n# 查看运行状态\nstableclaw status\n\n# 安装守护进程（后台运行）\nstableclaw daemon install"}
            </div>
            <CopyButton
              text={
                locale === "en"
                  ? "stableclaw onboard"
                  : "stableclaw onboard"
              }
            />
          </div>
        </motion.div>

        {/* Docs Link */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          custom={3}
          className="mt-8 text-center"
        >
          <Button
            asChild
            variant="outline"
            className="rounded-xl px-6 border-claude-border hover:bg-claude-card"
          >
            <a
              href="https://github.com/ctz168/stableclaw"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.install.docs}
              <ExternalLink className="w-3.5 h-3.5 ml-2" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
function Testimonials() {
  const { t } = useI18n();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Duplicate items for infinite scroll
  const items = [...t.testimonials.items, ...t.testimonials.items];

  return (
    <section id="testimonials" className="py-24 sm:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} custom={0}>
            <Badge
              variant="secondary"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium border border-claude-border/50 bg-claude-card/80 text-claude-text-secondary"
            >
              <Star className="w-3 h-3 text-claude-accent" />
              {t.testimonials.badge}
            </Badge>
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            custom={1}
            className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            {t.testimonials.title}{" "}
            <span className="text-gradient">
              {t.testimonials.titleHighlight}
            </span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            custom={2}
            className="mt-4 text-base sm:text-lg text-claude-text-secondary max-w-2xl mx-auto leading-relaxed"
          >
            {t.testimonials.subtitle}
          </motion.p>
        </motion.div>
      </div>

      {/* Infinite Scroll Track */}
      <div ref={scrollRef} className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-claude-bg to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-claude-bg to-transparent z-10 pointer-events-none" />

        <div className="flex gap-5 animate-scroll-left w-max">
          {items.map((item, i) => (
            <TestimonialCard
              key={i}
              quote={item.quote}
              author={item.author}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  const { t, locale } = useI18n();
  const year = new Date().getFullYear();

  const linkGroups = [
    {
      title: t.footer.links.project,
      links: [
        { label: t.footer.links.docs, href: "#" },
        { label: t.footer.links.install, href: "#install" },
        { label: t.footer.links.changelog, href: "#" },
      ],
    },
    {
      title: t.footer.links.community,
      links: [
        {
          label: t.footer.links.github,
          href: "https://github.com/ctz168/stableclaw",
        },
        { label: t.footer.links.discussions, href: "#" },
        { label: t.footer.links.issues, href: "#" },
        { label: t.footer.links.contribute, href: "#" },
      ],
    },
    {
      title: t.footer.links.legal,
      links: [
        { label: t.footer.links.license, href: "#" },
        { label: t.footer.links.privacy, href: "#" },
        { label: t.footer.links.terms, href: "#" },
      ],
    },
  ];

  return (
    <footer className="border-t border-claude-border/50 bg-claude-card/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-claude-accent flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-4 h-4 text-white"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 3C8 3 5 7 5 11c0 3 2 6 5 7v2h4v-2c3-1 5-4 5-7 0-4-3-8-7-8z" />
                  <path d="M3 9c-2-1-2 3 0 4" />
                  <path d="M21 9c2-1 2 3 0 4" />
                </svg>
              </div>
              <span className="text-base font-bold text-claude-text tracking-tight">
                Stable<span className="text-claude-accent">Claw</span>
              </span>
            </div>
            <p className="text-sm text-claude-text-secondary leading-relaxed max-w-[200px]">
              {t.footer.desc}
            </p>
            <a
              href="https://github.com/ctz168/stableclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-claude-text-secondary hover:text-claude-accent transition-colors"
            >
              <Github className="w-4 h-4" />
              ctz168/stableclaw
            </a>
          </div>

          {/* Link Groups */}
          {linkGroups.map((group, i) => (
            <div key={i}>
              <h4 className="text-sm font-semibold text-claude-text mb-3">
                {group.title}
              </h4>
              <ul className="space-y-2">
                {group.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href={link.href}
                      className="text-sm text-claude-text-secondary hover:text-claude-text transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-claude-border/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-claude-text-secondary">
            {t.footer.copyright.replace("2025", String(year))}
          </p>
          <p className="text-xs text-claude-text-secondary">
            Based on{" "}
            <a
              href="https://openclaw.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-claude-accent hover:underline"
            >
              OpenClaw
            </a>{" "}
            by{" "}
            <a
              href="https://github.com/steipete"
              target="_blank"
              rel="noopener noreferrer"
              className="text-claude-accent hover:underline"
            >
              @steipete
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main Page ─── */
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-claude-bg">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Install />
        <Testimonials />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
