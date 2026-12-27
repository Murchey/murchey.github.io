/**
 * 项目展示数据。
 * 新增一个项目时，只需在 projects 数组里追加一项即可。
 *
 * 发布入口统一指向代码托管平台的 Releases；Gitee 使用 /releases/latest，
 * 发布新版本后按钮自动指向最新一版。
 */

/** 单条发布链接 */
export interface ProjectLink {
  /** 来源名称，如「GitHub Releases」「Gitee Releases」 */
  label: string
  /** 下载地址 */
  url: string
  /** 备注信息，如提取码、镜像说明等，可选 */
  hint?: string
  /** 来源类型，决定按钮图标 */
  type?: 'github' | 'gitee' | 'cloud' | 'official' | 'mirror'
}

/** 一个成品项目 */
export interface ProjectItem {
  /** 唯一标识 */
  id: string
  /** 应用名称 */
  name: string
  /** 应用图标（emoji 或图片路径） */
  icon: string
  /** 一句话简介 */
  tagline: string
  /** 详细介绍 */
  description: string
  /** 当前版本号，未知时可省略 */
  version?: string
  /** 最近更新日期，未知时可省略 */
  updatedAt?: string
  /** 安装包大小，可选 */
  size?: string
  /** 支持的平台 */
  platforms: string[]
  /** 核心特性列表 */
  features: string[]
  /** 标签 */
  tags: string[]
  /** 不同来源的发布链接 */
  links: ProjectLink[]
  /** 源码仓库地址，可选 */
  repo?: string
}

export const projects: ProjectItem[] = [
  {
    id: 'warpweft-scheduler',
    name: 'WarpWeft Scheduler',
    icon: '🗓️',
    tagline: '单机与局域网小规模排课系统',
    description:
      '单机 / 局域网小规模排课系统。Electron + React 商务界面、本地 JSON 数据层、独立 Java 21 求解器；可选 Linux 服务端供多人共享。数据留在本机，工作区是可备份的单文件 JSON / ZIP；规则用中文句子式构建器表达，支持影响预览与「模拟放宽」试算。',
    version: 'v0.1.2',
    updatedAt: '2026-12-03',
    size: '约 1–81 MB',
    platforms: ['Windows', 'Linux'],
    features: [
      '数据留在本机：不依赖云端，工作区可备份为单文件 JSON / ZIP',
      '规则可解释：中文句子式规则构建器，支持影响预览与「模拟放宽」试算',
      '求解可追溯：固定时间硬保护、锁定课程、局部重排、候选与正式版分离',
      '排课准备：Excel 导入、教师不可用时间、教学计划、连堂与单双周配对',
      '课表查看与调代课：周课表网格、拖动交换、调课对调代课、Excel/CSV 导出',
      '两种形态：Windows 桌面单机，或 Linux 服务端 + 桌面客户端',
      '深色/浅色主题与中英双语界面',
    ],
    tags: ['Electron', 'React', 'Java 21', 'GPLv3'],
    links: [
      {
        label: 'Gitee Releases',
        url: 'https://gitee.com/Murchey/WarpWeft-Scheduler/releases/latest',
        type: 'gitee',
      },
      {
        label: 'GitHub Releases',
        url: 'https://github.com/Murchey/WarpWeft-Scheduler/releases/latest',
        type: 'github',
      },
    ],
    repo: 'https://github.com/Murchey/WarpWeft-Scheduler',
  },
  {
    id: 'aichat',
    name: 'AiChat',
    icon: '💬',
    tagline: '微信聊天风格的角色扮演 AI 应用',
    description:
      '一款角色扮演类微信聊天风格的 Flutter Android 应用：内置多个角色，可与角色进行一对一沉浸式聊天，支持发送图片、合并转发、角色包导入导出与自动更新。纯 Cupertino（iOS 风格）UI，仅适配 Android。所有数据均可自行导入导出，用户拥有完全的数据控制权。',
    version: 'v1.7.7',
    updatedAt: '2026-11-27',
    size: '约 26–28 MB',
    platforms: ['Android'],
    features: [
      '沉浸式角色聊天，内置人设与说话风格，支持自定义人设与用户关系',
      '语C模式：短信与括号动作流可切换，支持剧情推进、流式回复与候选行动',
      '多角色群聊：@ 角色必发言、引用回复、群头像与群简介',
      '角色包导入导出与创意工坊，可从 GitHub/Gitee 或对象储存下载角色、游戏与表情包',
      '持久化记忆与跨场景记忆池，聊天与朋友圈互动保持记忆连贯',
      '朋友圈、Markdown 渲染、聊天气泡样式与自定义聊天背景',
    ],
    tags: ['Flutter', 'AI', '角色扮演'],
    links: [
      {
        label: 'Gitee Releases',
        url: 'https://gitee.com/Murchey/AiChatApp/releases/latest',
        type: 'gitee',
      },
      {
        label: 'GitHub Releases',
        url: 'https://github.com/Murchey/AiChatApp/releases/latest',
        type: 'github',
      },
    ],
    repo: 'https://github.com/Murchey/AiChatApp',
  },
  {
    id: 'inkqilin-ledger',
    name: 'InkQilin Ledger',
    icon: '💰',
    tagline: '记账与人情往来的 Android 记账本',
    description:
      '一款基于 Jetpack Compose 与 Material 3 的个人财务 Android 应用，支持深浅色主题、多币种管理、账单记录、分类统计、Excel 导入导出，并内置人情往来的礼金账本。提供纯本地的基础模式与接入 AI 分析的智能模式。',
    version: 'v1.7.2',
    updatedAt: '2026-12-04',
    size: '约 31 MB',
    platforms: ['Android'],
    features: [
      '收支记录：金额键盘支持四则运算与括号，实时预览',
      '多币种管理与月度收支总览，7 日支出趋势图',
      '周/月/年/自定义区间统计，支持按分类下钻与同比对比',
      '资产总览：房产、股票、基金、存款等 8 类资产分类管理',
      '人情账本：婚丧嫁娶、收送礼金、联系人与标签统计',
      'AI 财务分析、账单图片 OCR 批量识别、支付通知自动记账',
      'Excel 导入导出、本地备份与腾讯云 COS 云备份，支持 AES-256-GCM 加密',
    ],
    tags: ['Kotlin', 'Jetpack Compose', 'Material 3'],
    links: [
      {
        label: 'Gitee Releases',
        url: 'https://gitee.com/Murchey/inkqinlin-ledger/releases/latest',
        type: 'gitee',
      },
      {
        label: 'GitHub Releases',
        url: 'https://github.com/Murchey/inkqilin-ledger/releases/latest',
        type: 'github',
      },
    ],
    repo: 'https://github.com/Murchey/inkqilin-ledger',
  },
  {
    id: 'qingluan-attendance',
    name: '青鸾考勤',
    icon: '📅',
    tagline: '离线优先的考勤登记与请假管理客户端',
    description:
      'Android 优先的 Flutter / Cupertino 考勤客户端。支持离线登记、请假管理、考勤分统计与双通道通知；写通同步在保存后自动上传，也可随时手动同步。云端文件同步适配器仍在后续里程碑。',
    version: 'v1.0.3',
    updatedAt: '2026-10-20',
    size: '约 21–27 MB',
    platforms: ['Android'],
    features: [
      '首页 / 记录 / 同步 / 设置四页，支持点击与拖动胶囊导航',
      '单人与批量登记、补录历史、签到签退时间与操作历史',
      '请假记录：按人登记区间与类型，已确认请假当天自动拦截考勤登记',
      '考勤分统计：按区间扣分规则计算，可查看每位成员的扣分明细',
      'Excel 与 CSV 名单导入、Excel 导出，支持字段选择与筛选范围',
      '写通同步与待上传队列，支持腾讯云 COS 等对象存储',
      '管理员通知发布、二维码配置与应用内更新',
    ],
    tags: ['Flutter', '考勤', '云同步'],
    links: [
      {
        label: 'Gitee Releases',
        url: 'https://gitee.com/Murchey/qingluan-attendance/releases/latest',
        type: 'gitee',
      },
      {
        label: 'GitHub Releases',
        url: 'https://github.com/Murchey/Qingluan-attendance/releases/latest',
        type: 'github',
      },
    ],
    repo: 'https://github.com/Murchey/Qingluan-attendance',
  },
  {
    id: 'xime-gboardlike',
    name: 'XimeGboard',
    icon: '⌨️',
    tagline: '五笔与拼音输入法的 Gboard 风格个性化分支',
    description:
      '基于 Rime 引擎的 Android 输入法，同时支持五笔与拼音。这是 Xime 的个人分支，围绕 Gboard 与 fcitx5-android 的使用习惯重做输入体验：Gboard 风格候选栏与主题、内置八元语法模型、FUTO Swipe 滑动输入、Google 风格设置页、可自定义的底部嵌入式工具条与剪贴板管理，并支持对象存储同步备份。',
    version: 'v1.3.0',
    updatedAt: '2026-12-06',
    size: '约 63 MB',
    platforms: ['Android'],
    features: [
      '五笔与拼音输入，支持全键盘、T9 拼音、数字与符号面板',
      '滑动输入：接入 FUTO Swipe 编码器与约束 CTC 解码，滑行轨迹平滑，候选栏顶缘显示解码进度',
      'Gboard 风格候选栏：更宽单元格、竖分隔、下拉展开更多候选',
      '精选现代主题：微信、QQ、Telegram、X、GitHub、ChatGPT、Gboard、Claude、Material You、Nord、fcitx5 经典，支持明暗双色与 JSON 导入导出',
      '设置页按 Android 原生规范重做：Google 风格分组卡片、扁平分组与统一白卡',
      '底部嵌入式工具条：图标随留白自适应、磁贴可拖动，面板打开时自动隐藏',
      '字体选择器：系统默认 / 内置字体 / 导入字体，全局生效',
      '剪贴板保留时长可从 1 小时到 90 天，历史条数可自定义，支持置顶、编辑与左滑删除',
      '内置八元语法模型，候选随上文整句重排，模型可导入导出与停用',
      '内置在线语音识别：阿里百炼 / MiMo / MiniMax / OpenAI，填 Key 即用',
      '对象存储同步与备份：腾讯云 COS / 阿里云 OSS / S3 兼容存储',
    ],
    tags: ['Rime', '五笔', '拼音', '滑动输入', 'GPLv3'],
    links: [
      {
        label: 'Gitee Releases',
        url: 'https://gitee.com/Murchey/Xime-Gboardlike/releases/latest',
        type: 'gitee',
      },
      {
        label: 'GitHub Releases',
        url: 'https://github.com/Murchey/Xime-Gboardlike/releases/latest',
        type: 'github',
      },
    ],
    repo: 'https://github.com/Murchey/Xime-Gboardlike',
  },
  {
    id: 'vellum',
    name: 'Vellum',
    icon: '📚',
    tagline: '以阅读为核心的本地电子书应用',
    description:
      '一个安静的「数字书房」：以阅读为核心的本地电子书应用，Cupertino-first，数据只存在于本机。支持 EPUB / MOBI / TXT 导入、上下滚动与左右翻页、目录全文搜索、划线笔记与本地 Markdown 写作。',
    version: 'v1.1.0',
    updatedAt: '2026-11-22',
    size: '约 26–29 MB',
    platforms: ['Android'],
    features: [
      '书库：EPUB / MOBI / TXT 导入，三列网格书架，自定义文件夹与自定义封面',
      '阅读：上下滚动 / 左右翻页，翻页动画、进度条、书签与划线笔记',
      '全文搜索：按章节分组，关键词高亮与上下文，逐条跳转并在正文高亮',
      '排版：字号、行距、字重、亮度、护眼、背景色与自定义 TTF 字体',
      '写作：本地文稿、输入自动保存、Markdown 本地预览与小说模式',
      '笔记导入导出、数据备份（可选 AES-256-GCM 加密）与对象存储云备份',
      '阅读统计、继续阅读小组件与应用内更新',
    ],
    tags: ['Flutter', '电子书', '本地优先'],
    links: [
      {
        label: 'Gitee Releases',
        url: 'https://gitee.com/Murchey/vellum/releases/latest',
        type: 'gitee',
      },
      {
        label: 'GitHub Releases',
        url: 'https://github.com/Niriko-mu/Vellum/releases/latest',
        type: 'github',
      },
    ],
    repo: 'https://github.com/Niriko-mu/Vellum',
  },
  {
    id: 'endfieldime',
    name: 'EndfieldIME · 终末地输入法',
    icon: '⌨️',
    tagline: '基于小狼毫的终末地风格 Windows 输入法',
    description:
      '基于小狼毫 Weasel 与 Rime 的 Windows 输入法，按 endfield-ui 规范设计候选窗，不使用游戏素材。设计理念是简洁可靠、开箱即用、配置方便：安装器内置方案选择与部署进度，程序文件与用户数据分开存放，设置中心按原生规范重做，同时保留 Rime 完整的方案与词库生态。',
    version: 'v1.0.1',
    updatedAt: '2026-12-06',
    size: '约 22 MB',
    platforms: ['Windows'],
    features: [
      '终末地风格候选窗：按 endfield-ui 规范绘制，不使用任何游戏素材',
      '开箱即用：安装器内置方案选择与部署进度窗口，装完即可输入',
      '程序与用户数据分离：程序装在 Program Files，数据默认放在「文档\EndfieldIME」',
      '支持静默安装：`WeaselSetup.exe /si`、`/si-ui`、`/userdir:<dir>` 便于批量部署',
      '任务栏中／英状态图标随输入状态同步变化，右键即可打开输入法设定与输入统计',
      'F4 打开 Rime 方案选单，随时切换输入方案与方案选项',
      '手动改完配置后可从任务栏图标「重新部署」，无需重启',
      '沿用 Rime 生态：输入方案、词库、定制指南全部通用（GPLv3）',
    ],
    tags: ['C++', 'Rime', 'Windows', 'GPLv3'],
    links: [
      {
        label: 'Gitee Releases',
        url: 'https://gitee.com/Murchey/EndfieldIME/releases/latest',
        type: 'gitee',
      },
      {
        label: 'GitHub Releases',
        url: 'https://github.com/Murchey/EndfieldIME/releases/latest',
        type: 'github',
      },
    ],
    repo: 'https://github.com/Murchey/EndfieldIME',
  },
];

/** 按 id 查找项目。 */
export function findProject(id: string): ProjectItem | undefined {
  return projects.find((project) => project.id === id)
}
