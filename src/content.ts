export type Lang = 'zh' | 'en'

export const profile = {
  name: 'Jason Fenng',
  email: 'jason.fenng@gmail.com',
  /** Fill in when the public LinkedIn URL is ready. Empty hides the link. */
  linkedin: '',
}

/** Hero keywords stay in English on both locales. Keep the JSON-LD knowsAbout list in index.html aligned with this set. */
export const keywords = [
  'React',
  'TypeScript',
  'DEX',
  'EVM',
  'Multi-chain',
  'Wallet',
  'SDK',
  'Redux',
  'Tauri',
  'Solana',
]

type Project = {
  name: string
  points: string[]
}

type SkillGroup = {
  label: string
  items?: string[]
  detail?: string
}

type Job = {
  company: string
  title: string
  start: string
  end: string
  stack?: string
  intro: string
  highlights?: string[]
  projects?: Project[]
  /** Earlier roles use the “core work” heading from the original resume. */
  variant?: 'work'
}

export type LocaleContent = {
  role: string
  summary: string[]
  present: string
  keywordsLabel: string
  languageLabel: string
  sections: {
    overview: string
    skills: string
    experience: string
  }
  labels: {
    stack: string
    highlights: string
    projects: string
    work: string
    colon: string
  }
  skillGroups: SkillGroup[]
  jobs: Job[]
}

export const content: Record<Lang, LocaleContent> = {
  zh: {
    role: 'Web3 前端工程师',
    summary: [
      '2014 年软件工程（Java 方向）本科毕业，拥有 10 年以上 React 体系前端研发与团队管理经验。',
      '专注于 React 技术生态，熟练掌握 React 全家桶、状态管理、工程化架构设计。近 5 年从事 Web3 DApp、DEX 去中心化交易领域，熟悉 EVM 多链、合约交互、链上签名与跨链逻辑，具备基于 React 从零搭建大型复杂应用、模块化拆分、性能优化、多端复用的全链路落地能力。',
    ],
    present: '至今',
    keywordsLabel: '技术关键字',
    languageLabel: '语言',
    sections: {
      overview: '概况',
      skills: '技能',
      experience: '工作经历',
    },
    labels: {
      stack: '项目技术栈',
      highlights: '核心成果',
      projects: '主要项目',
      work: '核心工作 & 成果',
      colon: '： ',
    },
    skillGroups: [
      {
        label: '前端开发',
        items: ['TypeScript', 'React', 'Redux', 'MobX', 'Node.js', 'Webpack'],
      },
      {
        label: 'Web3 技术',
        items: ['ethers.js', 'web3.js'],
      },
      {
        label: '链上交互',
        detail: '深入掌握智能合约集成、交易生命周期管理、Gas 估算与优化，以及链上签名流程。',
      },
      {
        label: 'AI 开发效能',
        detail:
          '基于 Cursor、Claude Code 等 AI Coding Agent 搭建项目级 AI 开发工作流，辅助完成需求分析、Tech Plan、代码实现，提升研发效率。',
      },
      {
        label: '协作与工具',
        items: ['Git', 'Jira', 'Figma', 'Slack', 'CI/CD'],
        detail: '实践经验丰富。',
      },
    ],
    jobs: [
      {
        company: 'tt-group',
        title: '前端研发工程师（架构方向）',
        start: '2026/05',
        end: 'present',
        stack: 'React + Redux + TypeScript + Tauri',
        intro:
          '负责团队前端基建建设、页面性能优化、技术架构迭代，同时承接核心业务需求开发。',
        highlights: [
          '推动项目架构升级，优化 Webpack 打包策略，落地 TypeScript 3.x 至 5.x 全量升级，统一类型规范，消除长期存在的类型报错隐患。',
          '建设 AI Coding Workflow，规范项目 rules，搭建开发工作流，提升开发效率。',
          '搭建内部工作流自动化工具，减少重复人工操作，改善团队开发体验。',
          '开发静态资源检测脚本，自动化排查 SVG 图片重复引入问题，降低包体积冗余。',
          '改造多商户动态主题模式，重构 MUI Theme 调用逻辑，提升主题渲染稳定性与可维护性。',
        ],
        projects: [
          {
            name: 'Tauri Perpetual',
            points: [
              '将原有合约交易项目迁移至 Tauri APP。',
              '重构 WebSocket 部分，实现实时行情及交易数据展示模块，处理盘口、最新成交、标记价格、资金费率、持仓及订单状态等高频数据更新。',
              '构建 Token 领域模型，优化交易中的高精度计算问题，引入 BigNumber / Big.js 等方案处理价格、数量、保证金及盈亏等计算，避免 JavaScript 浮点数精度问题。',
              '基于 React + Redux 等技术栈进行交易模块组件化及状态管理设计，抽象通用交易组件和业务逻辑，提升多交易对、多合约场景下的开发复用效率。',
            ],
          },
          {
            name: 'Legacy Code Upgrade',
            points: ['迁移老项目，更新打包配置、npm 包管理，修复 lint、ts check 等问题。'],
          },
          {
            name: 'AI Coding Workflow',
            points: [
              '基于 Cursor / Claude Code 搭建项目级 Vibe Coding 工作流，通过 Rules、Commands、Context Engineering 将项目架构、技术规范、业务规则及开发流程结构化，使 AI 能够快速建立项目上下文。',
              '建立 Requirement Analysis → Tech Plan → Implementation → Testing → Review → Refactoring 的 Agent 开发流程，让 AI 从单纯的代码生成工具升级为参与完整研发流程的 Coding Agent。',
              '将项目中的通用开发经验、编码规范及问题排查方案沉淀为可复用的 AI Rules / Commands，降低重复沟通成本，提高 AI 生成代码的一致性与可维护性。',
            ],
          },
          {
            name: 'User UI Editor',
            points: ['开发可视化 UI 主题编辑器，赋能运营快速配置商户专属界面风格。'],
          },
        ],
      },
      {
        company: 'OKX',
        title: 'Staff Engineer',
        start: '2021/04',
        end: '2025/10',
        stack: 'React + MobX + TypeScript',
        intro:
          '作为核心研发人员负责 OKX Web3 DEX Swap 产品的前端开发与架构设计，实现高性能、多链互通的代币兑换流程。',
        highlights: [
          '负责 Swap 模块从架构设计到实现落地，覆盖单链、跨链、Instant Trade、Widget、插件及收费逻辑等功能。',
          '深入链上交互逻辑（合约集成、签名交易、事件管理、订单流程），支持多网络交易。',
          '与后端和智能合约团队协作，统一接口与数据规范，提升模块复用率与可维护性。',
          '维护 Cursor prompt 规范，辅助业务逻辑开发、代码规范校验与单元测试体系完善，标准化研发流程，提升交付质量与迭代效率。',
          '推动国际化（i18n）与响应式优化，显著提升全球用户体验。',
        ],
        projects: [
          {
            name: 'DEX Swap 核心模块',
            points: ['实现多链收费/返佣功能，支持动态网络费率配置。'],
          },
          {
            name: 'OKX Wallet Swap 插件版',
            points: ['实现钱包插件环境与 DEX 模块通信，提升同构复用率至 70%+，优化交易确认与用户提示体验。'],
          },
          {
            name: 'Instant Trade（Solana 即时交易）',
            points: ['从 0 到 1 搭建交易能力，支持 Solana 链及静默签名机制。'],
          },
          {
            name: 'OKX DEX Widget SDK',
            points: [
              '开发并维护 @okxweb3/dex-widget 官方 SDK，支持默认币对配置、Swap/Bridge 自定义参数、DApp 钱包交互与订单推送功能。',
            ],
          },
        ],
      },
      {
        company: '北京玉符飞扬科技有限公司',
        variant: 'work',
        title: '前端经理',
        start: '2017/07',
        end: '2021/04',
        stack: 'TypeScript、React + SSR',
        intro:
          '管理 5 人前端团队，负责产品架构设计、技术选型与交付质量。主导前端技术栈从 React + Flux + Redux 向 TypeScript、React + SSR 的升级。',
        projects: [
          {
            name: 'IDaaS Web 主产品',
            points: [
              '负责整体技术方案与迭代规划，构建企业级身份管理系统。',
              '推动通用组件库与前端插件化系统，建立私有 npm 仓库，提高复用率与交付效率。',
              '实现动态模板渲染与配置系统、验证码/邮件服务、日志分析功能。',
              '优化前端工程部署流程，落地 Jenkins + Python 自动化方案。',
            ],
          },
          {
            name: 'MFA 身份认证器 & 移动门户 App',
            points: [
              '设计并实现两款移动端产品，集成 OTP 与设备间唤起功能。',
              '完成自动化构建与用户升级机制，App 成功上架 App Store。',
            ],
          },
          {
            name: 'CS 客户端与浏览器插件',
            points: [
              '基于 Electron 实现跨端密码加密存储与应用唤起逻辑。',
              '开发 Chrome 与 IE 插件版本（Chrome 插件已上架应用市场）。',
            ],
          },
          {
            name: 'fe-python-tools 开发工具箱',
            points: [
              '使用 Python Web 服务搭建前端本地工具平台，集成 json-server 实现数据模拟与调试功能，降低新人上手成本。',
            ],
          },
        ],
      },
      {
        company: '北京六艺九州科技有限公司',
        variant: 'work',
        title: '研发工程师',
        start: '2016/08',
        end: '2017/07',
        intro: '负责入境游 SaaS 平台及多系统（LocalSupplier、PMS、POS）前端开发。',
        highlights: [
          '设计可复用基础组件与业务视图组件，提高开发一致性与扩展性。',
          '构建表单控件、富文本编辑器、地图定位组件等通用模块，完善前端开发文档与规范。',
        ],
      },
    ],
  },
  en: {
    role: 'Web3 Frontend Engineer',
    summary: [
      'Graduated in 2014 with a bachelor’s degree in Software Engineering (Java), with 10+ years of React frontend development and team management.',
      'Focused on the React ecosystem, and proficient in the React stack, state management, and engineering architecture. The last five years have been in Web3 DApps and DEX decentralized trading, covering EVM multi-chain, contract interaction, on-chain signing, and cross-chain logic, with the ability to build large, complex React applications from scratch and carry them through modularization, performance optimization, and multi-end reuse.',
    ],
    present: 'Present',
    keywordsLabel: 'Keywords',
    languageLabel: 'Language',
    sections: {
      overview: 'Profile',
      skills: 'Skills',
      experience: 'Experience',
    },
    labels: {
      stack: 'Tech stack',
      highlights: 'Key results',
      projects: 'Selected projects',
      work: 'Core work and results',
      colon: ': ',
    },
    skillGroups: [
      {
        label: 'Frontend development',
        items: ['TypeScript', 'React', 'Redux', 'MobX', 'Node.js', 'Webpack'],
      },
      {
        label: 'Web3 technologies',
        items: ['ethers.js', 'web3.js'],
      },
      {
        label: 'On-chain interaction',
        detail:
          'Deep command of smart-contract integration, transaction lifecycle management, gas estimation and optimization, and the on-chain signing flow.',
      },
      {
        label: 'AI development efficiency',
        detail:
          'Built project-level AI development workflows with AI coding agents such as Cursor and Claude Code, assisting requirements analysis, tech plans, and implementation, and raising engineering efficiency.',
      },
      {
        label: 'Collaboration and tools',
        items: ['Git', 'Jira', 'Figma', 'Slack', 'CI/CD'],
        detail: 'Extensive hands-on experience.',
      },
    ],
    jobs: [
      {
        company: 'tt-group',
        title: 'Frontend Engineer, Architecture',
        start: '2026/05',
        end: 'present',
        stack: 'React + Redux + TypeScript + Tauri',
        intro:
          'Responsible for the team’s frontend infrastructure, page performance, and architecture iteration, while also delivering core product work.',
        highlights: [
          'Drove the architecture upgrade, optimized the Webpack bundling strategy, and completed a full TypeScript 3.x to 5.x migration, unifying type conventions and removing long-standing type-error risk.',
          'Built the AI Coding Workflow, standardized project rules, and set up the development workflow to raise engineering efficiency.',
          'Built internal workflow automation tools, cutting repetitive manual work and improving the team’s development experience.',
          'Wrote a static-asset check script that automatically finds duplicate SVG imports and reduces package bloat.',
          'Reworked multi-merchant dynamic theming and refactored MUI Theme usage, improving theme rendering stability and maintainability.',
        ],
        projects: [
          {
            name: 'Tauri Perpetual',
            points: [
              'Migrated the existing contract-trading product to a Tauri app.',
              'Rebuilt the WebSocket layer and the live market and trading data views, handling high-frequency updates for the order book, latest trades, mark price, funding rate, positions, and order status.',
              'Built a Token domain model and addressed high-precision calculation in trading, introducing BigNumber / Big.js for price, quantity, margin, and PnL to avoid JavaScript floating-point precision issues.',
              'Designed trading-module components and state management with React and Redux, extracting shared trading components and business logic to improve reuse across multiple pairs and contracts.',
            ],
          },
          {
            name: 'Legacy Code Upgrade',
            points: [
              'Migrated a legacy project, updated the build configuration and npm package management, and fixed lint and ts check issues.',
            ],
          },
          {
            name: 'AI Coding Workflow',
            points: [
              'Built a project-level vibe-coding workflow on Cursor / Claude Code. Through Rules, Commands, and context engineering, structured the architecture, technical standards, business rules, and development process so the AI can establish project context quickly.',
              'Established an agent development flow of Requirement Analysis → Tech Plan → Implementation → Testing → Review → Refactoring, moving the AI from a code-generation tool to a coding agent that takes part in the full engineering process.',
              'Turned shared development experience, coding standards, and debugging playbooks into reusable AI Rules / Commands, lowering repeated communication cost and making generated code more consistent and maintainable.',
            ],
          },
          {
            name: 'User UI Editor',
            points: [
              'Built a visual UI theme editor so operations staff can quickly configure a merchant-specific interface.',
            ],
          },
        ],
      },
      {
        company: 'OKX',
        title: 'Staff Engineer',
        start: '2021/04',
        end: '2025/10',
        stack: 'React + MobX + TypeScript',
        intro:
          'As a core engineer, responsible for frontend development and architecture of the OKX Web3 DEX Swap product, delivering a high-performance, multi-chain token swap flow.',
        highlights: [
          'Owned the Swap module from architecture through implementation, covering single-chain, cross-chain, Instant Trade, the widget, the plugin, and fee logic.',
          'Went deep on on-chain interaction, including contract integration, signed transactions, event handling, and the order flow, with support for trading across multiple networks.',
          'Worked with backend and smart-contract teams to unify APIs and data conventions, raising module reuse and maintainability.',
          'Maintained the Cursor prompt guide, supporting business-logic development, code-standard checks, and the unit-test setup, and standardizing the engineering process to improve delivery quality and iteration speed.',
          'Drove internationalization (i18n) and responsive improvements, significantly improving the experience for users worldwide.',
        ],
        projects: [
          {
            name: 'DEX Swap core module',
            points: ['Implemented multi-chain fees and rebates, with dynamic per-network fee configuration.'],
          },
          {
            name: 'OKX Wallet Swap plugin',
            points: [
              'Connected the wallet-plugin environment with the DEX module, raised isomorphic reuse to 70%+, and improved trade confirmation and user prompts.',
            ],
          },
          {
            name: 'Instant Trade (Solana instant trading)',
            points: ['Built the trading capability from zero, with support for the Solana chain and silent signing.'],
          },
          {
            name: 'OKX DEX Widget SDK',
            points: [
              'Developed and maintained the official @okxweb3/dex-widget SDK, including default pair configuration, custom Swap/Bridge parameters, DApp wallet interaction, and order push.',
            ],
          },
        ],
      },
      {
        company: 'Beijing Yufu ID Technology Co., Ltd.',
        variant: 'work',
        title: 'Frontend Manager',
        start: '2017/07',
        end: '2021/04',
        stack: 'TypeScript, React + SSR',
        intro:
          'Managed a frontend team of 5, responsible for product architecture, technology choices, and delivery quality. Led the frontend stack upgrade from React + Flux + Redux to TypeScript and React + SSR.',
        projects: [
          {
            name: 'IDaaS Web',
            points: [
              'Owned the overall technical plan and iteration roadmap, and built an enterprise identity-management system.',
              'Drove a shared component library and a frontend plugin system, and set up a private npm registry, raising reuse and delivery efficiency.',
              'Implemented dynamic template rendering and configuration, captcha and email services, and log analysis.',
              'Improved the frontend release pipeline and landed a Jenkins + Python automation setup.',
            ],
          },
          {
            name: 'MFA authenticator and mobile portal app',
            points: [
              'Designed and built two mobile products, integrating OTP and cross-device launch.',
              'Completed automated builds and the user upgrade mechanism. The app shipped on the App Store.',
            ],
          },
          {
            name: 'CS client and browser extensions',
            points: [
              'Used Electron for cross-platform encrypted password storage and application launch.',
              'Built Chrome and IE extension versions. The Chrome extension was listed on the extension store.',
            ],
          },
          {
            name: 'fe-python-tools',
            points: [
              'Built a local frontend tool platform with a Python web service and integrated json-server for data mocking and debugging, lowering the cost for new engineers to get started.',
            ],
          },
        ],
      },
      {
        company: 'Beijing Liuyi Jiuzhou Technology Co., Ltd.',
        variant: 'work',
        title: 'Software Engineer',
        start: '2016/08',
        end: '2017/07',
        intro:
          'Frontend development for an inbound-travel SaaS platform and its related systems (LocalSupplier, PMS, and POS).',
        highlights: [
          'Designed reusable base components and business view components, improving development consistency and extensibility.',
          'Built shared modules including form controls, a rich-text editor, and a map-location component, and completed the frontend development docs and conventions.',
        ],
      },
    ],
  },
}
