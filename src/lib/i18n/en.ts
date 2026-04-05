export const en = {
  nav: {
    home: "Home",
    features: "Features",
    install: "Install",
    community: "Community",
    github: "GitHub",
  },
  hero: {
    badge: "Enterprise-Grade Stable AI Assistant",
    titleLine1: "Your Stable",
    titleHighlight: "AI Assistant",
    titleLine2: "for Production",
    subtitle:
      "Based on OpenClaw v2026.4.3, enhanced for enterprise stability. Supporting 20+ messaging channels, multiple AI models, and 85+ extension plugins — deploy with confidence.",
    cta: "Get Started",
    github: "View on GitHub",
    stats: {
      channels: "20+ Channels",
      models: "Multi-Model",
      plugins: "85+ Plugins",
      openSource: "Open Source",
    },
  },
  features: {
    badge: "Core Features",
    title: "Everything You Need,",
    titleHighlight: "Enterprise-Ready",
    subtitle:
      "StableClaw builds upon OpenClaw with enterprise-grade enhancements for stability, reliability, and maintainability — purpose-built for production environments.",
    items: [
      {
        title: "20+ Messaging Channels",
        desc: "Connect seamlessly across Telegram, Discord, Slack, WeChat, WhatsApp, and more. Your AI assistant is always just a message away, meeting users wherever they already communicate.",
        icon: "message",
      },
      {
        title: "Multi AI Model Support",
        desc: "Supports OpenAI GPT-4o, Anthropic Claude, Google Gemini, Moonshot/Kimi, DeepSeek, and more. Configure multiple providers simultaneously and switch models with a single command.",
        icon: "brain",
      },
      {
        title: "85+ Extension Plugins",
        desc: "A rich plugin ecosystem that extends your assistant's capabilities. From email management and calendar scheduling to code review and automated workflows — the possibilities are endless.",
        icon: "puzzle",
      },
      {
        title: "Enterprise Stability",
        desc: "Zero-downtime maintenance, health monitoring, automatic error recovery, and hot-reload configuration updates. Built to run 24/7 without interruption in demanding production environments.",
        icon: "shield",
      },
      {
        title: "One-Click Installation",
        desc: "No manual setup required. A single command handles everything — Node.js detection, dependency installation, and interactive configuration. Be up and running in under 5 minutes.",
        icon: "rocket",
      },
      {
        title: "Daemon Process Management",
        desc: "Built-in daemon support keeps StableClaw running persistently in the background. Auto-restart on crashes, log rotation, and systemd integration for seamless deployment.",
        icon: "server",
      },
    ],
  },
  install: {
    badge: "Quick Start",
    title: "Up and Running",
    titleHighlight: "in Minutes",
    subtitle:
      "No need to manually install Node.js, Git, or any other dependencies. The installer script automatically detects and sets up everything for you.",
    windows: "Windows (PowerShell)",
    macos: "macOS / Linux",
    config: "Post-Install Configuration",
    configDesc:
      "After installation, run the interactive setup wizard to configure your AI model provider, messaging channels, and agent behavior. The wizard guides you through every step.",
    docs: "Read Full Documentation",
  },
  testimonials: {
    badge: "Community",
    title: "Loved by",
    titleHighlight: "Developers",
    subtitle:
      "StableClaw inherits the vibrant OpenClaw community. Here's what developers are saying about the project.",
    items: [
      {
        quote:
          "Setup @openclaw yesterday. All I have to say is, wow. The fact that claw can just keep building upon itself just by talking to it in Discord is crazy. The future is already here.",
        author: "@jonahships_",
      },
      {
        quote:
          "After years of AI hype, I thought nothing could faze me. Then I installed @openclaw. From nervous 'hi what can you do?' to full throttle — design, code review, taxes, PM, content pipelines. AI as teammate, not tool.",
        author: "@lycfyi",
      },
      {
        quote:
          "I've enjoyed my OpenClaw so much that I needed to clone it. It figured out exactly how to do it, then executed it itself so I have 3 instances running concurrently.",
        author: "@jdrhyne",
      },
      {
        quote:
          "Why OpenClaw is nuts: your context and skills live on YOUR computer, not a walled garden. It's open source. Growing community building skills. Proactive AF: cron jobs, reminders, background tasks.",
        author: "@danpeguine",
      },
      {
        quote:
          "I got up and running today with OpenClaw and it's been nothing short of an iPhone moment for me. This first true personal assistant experience — it's magical!",
        author: "@dajaset",
      },
      {
        quote:
          "OpenClaw is the first 'software' in ages for which I constantly check for new releases on GitHub. It's hard to put into words. It's a special project.",
        author: "@cnakazawa",
      },
    ],
  },
  footer: {
    desc: "Enterprise-grade stable AI assistant based on OpenClaw. Open source, extensible, and built for production.",
    links: {
      project: "Project",
      docs: "Documentation",
      install: "Installation",
      changelog: "Changelog",
      community: "Community",
      github: "GitHub",
      discussions: "Discussions",
      issues: "Issues",
      contribute: "Contribute",
      legal: "Legal",
      license: "License",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
    copyright: "© 2025 ctz168. Based on OpenClaw. Built with ❤️",
  },
} as const;
