export const zh = {
  nav: {
    home: "首页",
    features: "功能特性",
    install: "安装部署",
    community: "社区",
    github: "GitHub",
  },
  hero: {
    badge: "企业级稳定版 AI 助手",
    titleLine1: "你的稳定",
    titleHighlight: "AI 助手",
    titleLine2: "为企业而生",
    subtitle:
      "基于 OpenClaw v2026.4.3，专为企业级稳定性增强。支持 20+ 消息渠道、多 AI 模型、85+ 扩展插件 —— 值得信赖的生产环境部署。",
    cta: "立即开始",
    github: "GitHub 仓库",
    stats: {
      channels: "20+ 渠道",
      models: "多模型",
      plugins: "85+ 插件",
      openSource: "开源",
    },
  },
  features: {
    badge: "核心功能",
    title: "企业级功能，",
    titleHighlight: "开箱即用",
    subtitle:
      "StableClaw 在 OpenClaw 的基础上增加了多项企业级增强功能，特别适合需要高可用性、零停机维护和自动化运维的生产环境。",
    items: [
      {
        title: "20+ 消息渠道",
        desc: "无缝连接 Telegram、Discord、Slack、微信、WhatsApp 等 20+ 消息平台。AI 助手始终触手可及，在用户已有的沟通渠道中随时待命。",
        icon: "message",
      },
      {
        title: "多 AI 模型支持",
        desc: "支持 OpenAI GPT-4o、Anthropic Claude、Google Gemini、Moonshot/Kimi、DeepSeek 等主流大模型。可同时配置多个供应商，一条命令切换模型。",
        icon: "brain",
      },
      {
        title: "85+ 扩展插件",
        desc: "丰富的插件生态，扩展 AI 助手能力边界。从邮件管理、日程安排到代码审查、自动化工作流 —— 可能性无限。",
        icon: "puzzle",
      },
      {
        title: "企业级稳定性",
        desc: "零停机维护、健康监控、自动错误恢复、热加载配置更新。为苛刻的生产环境打造，7×24 小时稳定运行不间断。",
        icon: "shield",
      },
      {
        title: "一键安装部署",
        desc: "无需手动安装 Node.js、Git 等依赖。一条命令搞定一切 —— 自动检测环境、安装依赖、交互式配置。5 分钟内即可完成部署。",
        icon: "rocket",
      },
      {
        title: "守护进程管理",
        desc: "内置守护进程支持，后台持久运行。崩溃自动重启、日志轮转、systemd 集成，让部署和管理变得简单高效。",
        icon: "server",
      },
    ],
  },
  install: {
    badge: "快速开始",
    title: "几分钟",
    titleHighlight: "即可部署",
    subtitle:
      "无需手动安装 Node.js、Git 等任何依赖。安装脚本会自动检测并安装所有前置条件，复制一行命令即可完成安装。",
    windows: "Windows（PowerShell）",
    macos: "macOS / Linux",
    config: "安装后配置",
    configDesc:
      "安装完成后，运行交互式配置向导，配置 AI 模型供应商、消息渠道和 Agent 行为。向导会一步步引导你完成所有必要设置。",
    docs: "阅读完整文档",
  },
  testimonials: {
    badge: "社区",
    title: "深受开发者",
    titleHighlight: "喜爱",
    subtitle:
      "StableClaw 继承了 OpenClaw 活跃的开发者社区。以下是一些来自社区开发者的真实反馈。",
    items: [
      {
        quote:
          "昨天装了 OpenClaw，我只能说，哇。它可以在 Discord 里通过对话不断自我构建和进化，简直不可思议。未来已来。",
        author: "@jonahships_",
      },
      {
        quote:
          "经历了多年的 AI 炒作，我以为没有什么能让我惊讶了。然后我安装了 OpenClaw。从小心翼翼的'你好，你能做什么'到全速运转 —— 设计、代码审查、税务、项目管理、内容生产管线。AI 是队友，不是工具。",
        author: "@lycfyi",
      },
      {
        quote:
          "我用 OpenClaw 用得太开心了，以至于需要克隆一个实例。它自己搞清楚了怎么做，然后自己执行了，现在我有 3 个实例同时运行。",
        author: "@jdrhyne",
      },
      {
        quote:
          "OpenClaw 之所以厉害：你的上下文和技能存在于你自己的电脑上，而不是封闭花园。它是开源的，有不断增长的社区在构建新技能。主动式 AI：定时任务、提醒、后台任务。",
        author: "@danpeguine",
      },
      {
        quote:
          "今天装好了 OpenClaw，对我来说这绝对是 iPhone 时刻般的体验。这是第一个真正的个人 AI 助手体验 —— 太神奇了！",
        author: "@dajaset",
      },
      {
        quote:
          "OpenClaw 是多年来第一个让我不断去 GitHub 检查新版本的软件。很难用语言来形容，这是一个特别的项目。",
        author: "@cnakazawa",
      },
    ],
  },
  footer: {
    desc: "基于 OpenClaw 的企业级稳定版 AI 助手。开源、可扩展、为生产环境打造。",
    links: {
      project: "项目",
      docs: "文档",
      install: "安装指南",
      changelog: "更新日志",
      community: "社区",
      github: "GitHub",
      discussions: "讨论区",
      issues: "问题反馈",
      contribute: "贡献代码",
      legal: "法律信息",
      license: "许可证",
      privacy: "隐私政策",
      terms: "服务条款",
    },
    copyright: "© 2025 ctz168. 基于 OpenClaw. 用 ❤️ 构建",
  },
} as const;
