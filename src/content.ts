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

type TextLink = {
  phrase: string
  href: string
}

type Project = {
  name: string
  points: string[]
  /** Phrases inside points that should render as links. */
  links?: TextLink[]
}

const dexWidget: TextLink = {
  phrase: '@okxweb3/dex-widget',
  href: 'https://github.com/okx/dex-widget/tree/develop',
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
      '2014 年软件工程（Java 方向）本科毕业，拥有 10 年以上 React 体系前端研发经验，并有 5 人前端团队的管理经验。',
      '专注于 React 技术生态，熟练掌握 React 全家桶、状态管理、工程化架构设计。近 5 年从事 Web3 DApp、DEX 去中心化交易领域，熟悉 EVM 多链、合约交互、链上签名与跨链逻辑，具备基于 React 从零搭建大型复杂应用、模块化拆分、性能优化的全链路落地能力。',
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
        items: ['TypeScript', 'React', 'Redux', 'MobX', 'Webpack', 'Node.js'],
      },
      {
        label: 'Web3',
        items: ['ethers.js', 'web3.js', 'EVM', 'Solana'],
        detail: '合约集成、交易生命周期、Gas 估算与优化、链上签名与跨链。',
      },
      {
        label: '工程化',
        items: ['SDK', 'Tauri', 'CI/CD'],
      },
      {
        label: 'AI 研发',
        items: ['Cursor', 'Claude Code'],
        detail: '项目级 Rules、Commands，以及从需求到实现的研发流程。',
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
          '负责多商户合约交易产品的前端基建建设、页面性能优化与技术架构迭代，同时承接核心业务需求开发。',
        highlights: [
          '推动项目架构升级，优化 Webpack 打包策略，落地 TypeScript 3.x 至 5.x 全量升级，统一类型规范，消除长期存在的类型报错隐患。',
          '推动 AI 工具在团队研发中的工程化落地，构建标准化 AI Coding Workflow，沉淀可复用的项目上下文、开发规范及工作流，提升研发效率与代码质量。',
          '搭建提交前的 lint / 类型检查自动化，减少重复人工操作，改善团队开发体验。',
          '开发静态资源检测脚本，自动化排查 SVG 图片重复引入问题，降低包体积冗余。',
        ],
        projects: [
          {
            name: 'Tauri Perpetual',
            points: [
              '将原有合约交易项目迁移至 Tauri APP。',
              '重构 WebSocket 部分，实现实时行情及交易数据展示模块，处理盘口、最新成交、标记价格、资金费率、持仓及订单状态等高频数据更新。',
              '为交易代币建立数值模型，用 BigNumber / Big.js 处理价格、数量、保证金和盈亏，避免 JavaScript 浮点数精度问题。',
              '基于 React + Redux 等技术栈进行交易模块组件化及状态管理设计，抽象通用交易组件和业务逻辑，提升多交易对、多合约场景下的开发复用效率。',
            ],
          },
          {
            name: 'Legacy Code Upgrade',
            points: ['迁移老项目，整理 npm 包管理，并修复遗留的 lint 问题。'],
          },
          {
            name: 'AI Coding Workflow',
            points: [
              '项目上下文体系建设：基于 Cursor / Claude Code，梳理项目架构、技术规范及业务规则，通过 Rules 和 Context Engineering 构建结构化项目上下文。',
              '开发流程建设：建立 Requirement Analysis → Tech Plan → Implementation → Testing → Review → Refactoring 标准化工作流，引导 AI 完成从需求分析到代码交付的完整研发流程。',
              'AI 开发资产沉淀：将通用开发规范、业务经验及问题排查方案封装为可复用的 Rules / Commands / Skills，提升 AI 代码生成的一致性与可维护性。',
            ],
          },
          {
            name: 'User UI Editor',
            points: [
              '改造多商户动态主题模式，重构 MUI Theme 调用逻辑，提升主题渲染稳定性与可维护性。',
              '开发可视化 UI 主题编辑器，赋能运营快速配置商户专属界面风格。',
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
          '作为核心研发人员负责 OKX Web3 DEX Swap 产品的前端开发与架构设计，实现高性能、多链互通的代币兑换流程。',
        highlights: [
          '负责 Swap 模块从架构设计到实现落地，覆盖单链与跨链的代币兑换链路。',
          '深入链上交互逻辑（合约集成、签名交易、事件管理、订单流程），支持多网络交易。',
          '与后端和智能合约团队协作，统一接口与数据规范，提高模块可维护性。',
          '维护 Cursor prompt 规范，辅助业务逻辑开发、代码规范校验与单元测试体系完善，标准化研发流程，提升交付质量与迭代效率。',
          '推动国际化（i18n）与响应式优化，显著提升全球用户体验。',
        ],
        projects: [
          {
            name: 'DEX Swap 核心模块',
            points: ['实现单链、跨链交易，多链收费/返佣功能，支持动态网络费率配置。'],
          },
          {
            name: 'OKX Wallet Swap 插件版',
            points: ['实现钱包插件环境与 DEX 模块通信，提升同构复用率至 70%+，优化交易确认与用户提示体验。'],
          },
          {
            name: 'Instant Trade（Solana 即时交易）',
            points: ['从 0 到 1 搭建交易能力，支持 Solana 链，以及免逐笔弹窗的静默签名。'],
          },
          {
            name: 'OKX DEX Widget SDK',
            links: [dexWidget],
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
            name: '密码管理客户端与浏览器插件',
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
      'Graduated in 2014 with a bachelor’s degree in Software Engineering (Java), with 10+ years of React frontend development and experience managing a frontend team of 5.',
      'Focused on the React ecosystem, and proficient in the React stack, state management, and engineering architecture. The last five years have been in Web3 DApps and DEX decentralized trading, covering EVM multi-chain, contract interaction, on-chain signing, and cross-chain logic, with the ability to build large, complex React applications from scratch and carry them through modularization and performance optimization.',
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
        items: ['TypeScript', 'React', 'Redux', 'MobX', 'Webpack', 'Node.js'],
      },
      {
        label: 'Web3',
        items: ['ethers.js', 'web3.js', 'EVM', 'Solana'],
        detail:
          'Contract integration, transaction lifecycle, gas estimation and optimization, on-chain signing, and cross-chain flows.',
      },
      {
        label: 'Engineering',
        items: ['SDK', 'Tauri', 'CI/CD'],
      },
      {
        label: 'AI engineering',
        items: ['Cursor', 'Claude Code'],
        detail: 'Project-level Rules and Commands, from requirements through implementation.',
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
          'Responsible for the team’s frontend infrastructure, page performance, and architecture iteration for a multi-merchant contract-trading product, while also delivering core product work.',
        highlights: [
          'Drove the architecture upgrade, optimized the Webpack bundling strategy, and completed a full TypeScript 3.x to 5.x migration, unifying type conventions and removing long-standing type-error risk.',
          'Drove the engineering rollout of AI tools in team development, built a standardized AI Coding Workflow, and captured reusable project context, development standards, and workflows, improving engineering efficiency and code quality.',
          'Built pre-commit automation for lint and type checks, cutting repetitive manual work and improving the team’s development experience.',
          'Wrote a static-asset check script that automatically finds duplicate SVG imports and reduces package bloat.',
        ],
        projects: [
          {
            name: 'Tauri Perpetual',
            points: [
              'Migrated the existing contract-trading product to a Tauri app.',
              'Rebuilt the WebSocket layer and the live market and trading data views, handling high-frequency updates for the order book, latest trades, mark price, funding rate, positions, and order status.',
              'Built a numeric model for traded tokens, using BigNumber / Big.js for price, quantity, margin, and PnL to avoid JavaScript floating-point precision issues.',
              'Designed trading-module components and state management with React and Redux, extracting shared trading components and business logic to improve reuse across multiple pairs and contracts.',
            ],
          },
          {
            name: 'Legacy Code Upgrade',
            points: ['Migrated a legacy project, updated npm package management, and fixed the remaining lint issues.'],
          },
          {
            name: 'AI Coding Workflow',
            points: [
              'Project context system: On Cursor / Claude Code, organized the architecture, technical standards, and business rules, and built structured project context through Rules and Context Engineering.',
              'Development process: Established a standardized workflow of Requirement Analysis → Tech Plan → Implementation → Testing → Review → Refactoring, guiding the AI from requirements analysis through code delivery.',
              'AI development assets: Packaged shared development standards, domain knowledge, and debugging playbooks into reusable Rules / Commands / Skills, making generated code more consistent and maintainable.',
            ],
          },
          {
            name: 'User UI Editor',
            points: [
              'Reworked multi-merchant dynamic theming and refactored MUI Theme usage, improving theme rendering stability and maintainability.',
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
          'Was responsible for the Swap module from architecture through implementation, covering single-chain and cross-chain token swap flows.',
          'Went deep on on-chain interaction, including contract integration, signed transactions, event handling, and the order flow, with support for trading across multiple networks.',
          'Worked with backend and smart-contract teams to unify APIs and data conventions, improving maintainability across modules.',
          'Maintained the Cursor prompt standards, supporting business-logic development and code-standard checks, strengthened the unit-test system, and standardized the engineering process to improve delivery quality and iteration speed.',
          'Drove internationalization (i18n) and responsive improvements, significantly improving the experience for users worldwide.',
        ],
        projects: [
          {
            name: 'DEX Swap core module',
            points: [
              'Implemented single-chain and cross-chain trading, multi-chain fees and rebates, and dynamic per-network fee configuration.',
            ],
          },
          {
            name: 'OKX Wallet Swap plugin',
            points: [
              'Connected the wallet-plugin environment with the DEX module, raised shared code between the wallet extension and the web DEX to 70%+, and improved trade confirmation and in-product messages.',
            ],
          },
          {
            name: 'Instant Trade (Solana instant trading)',
            points: [
              'Built the trading capability from zero, with support for the Solana chain and silent signing that skips the per-trade confirmation popup.',
            ],
          },
          {
            name: 'OKX DEX Widget SDK',
            links: [dexWidget],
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
            name: 'Password-management client and browser extensions',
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
