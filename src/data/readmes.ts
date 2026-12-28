import { marked } from 'marked'

/**
 * 应用 README 与 Wiki 文档的渲染支持。
 * README 以 Markdown 源文件放在 src/data/readmes/<应用 id>.md，
 * Wiki 附加页面放在 src/data/docs/<应用 id>/<slug>.md，
 * 构建期打包进站点，运行时不依赖网络。
 */

export interface ReadmeTocItem {
  id: string
  text: string
  depth: number
}

export interface ReadmeDoc {
  html: string
  toc: ReadmeTocItem[]
}

export interface RenderMarkdownOptions {
  /** 项目仓库地址，用于把 README 的相对图片/链接改写到 GitHub。 */
  repo?: string
  /** Wiki 页面的静态资源根路径，如 `/docs/endfieldime/`。 */
  assetBase?: string
  /** Wiki 页面路由根路径，如 `/docs/endfieldime/`，用于改写 `.md` 站内链接。 */
  pageBase?: string
}

const modules = import.meta.glob<string>('./readmes/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

/** 取某个应用的 README 原文；没有对应文件时返回空串。 */
export function getReadmeSource(id: string): string {
  for (const path in modules) {
    const name = path.replace(/^.*\//, '').replace(/\.md$/, '')
    if (name === id) return modules[path]
  }
  return ''
}

/**
 * 生成与 GitHub 一致的标题锚点。
 * README 里的目录链接（如 [功能特性](#功能特性)）沿用 GitHub 的 slug 规则：
 * 转小写、去掉标点（保留中文/字母/数字/下划线/连字符）、每个空格转成一个连字符。
 */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/ /g, '-')
}

/** 还原 HTML 实体，得到可比对的纯文本。 */
function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

/**
 * 给标题注入 GitHub 兼容的 id，让 README 里的页内目录链接能跳转，
 * 同时提取 h2–h4 作为文档页的本页目录。
 * 直接后处理 HTML，避开 marked 各版本渲染器 API 的差异。
 */
function addHeadingIds(html: string): ReadmeDoc {
  const seen = new Map<string, number>()
  const toc: ReadmeTocItem[] = []

  const result = html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (_all, depthStr, inner) => {
    const depth = Number(depthStr)
    const label = decodeEntities(inner.replace(/<[^>]+>/g, '')).trim()
    let slug = slugify(label)
    if (!slug) return `<h${depth}>${inner}</h${depth}>`
    const count = seen.get(slug) ?? 0
    seen.set(slug, count + 1)
    if (count > 0) slug = `${slug}-${count}`
    if (depth >= 2 && depth <= 4 && label) {
      toc.push({ id: slug, text: label, depth })
    }
    return `<h${depth} id="${slug}">${inner}</h${depth}>`
  })

  return { html: result, toc }
}

/**
 * 把 README 里的相对路径改写成 GitHub 绝对地址。
 * README 里的截图、文档链接都是仓库内相对路径，原样渲染会 404。
 */
function rewriteRelativeUrls(html: string, repo?: string): string {
  if (!repo) return html
  const m = /github\.com\/([^/]+)\/([^/#?]+)/.exec(repo)
  if (!m) return html
  const owner = m[1]
  const name = m[2]
  const rawBase = `https://raw.githubusercontent.com/${owner}/${name}/HEAD/`
  const blobBase = `https://github.com/${owner}/${name}/blob/HEAD/`
  const norm = (p: string) => p.replace(/^\.\//, '')
  return html
    .replace(/src="(?!https?:|data:|\/\/|\/)([^"]+)"/g, (_all, p) => `src="${rawBase}${norm(p)}"`)
    .replace(/href="(?!https?:|data:|\/\/|#|mailto:)([^"]+)"/g, (_all, p) => `href="${blobBase}${norm(p)}"`)
}

/**
 * 改写 Wiki 页面里的相对资源与站内 Markdown 链接：
 * - `./images/a.png` → `/docs/<项目>/images/a.png`
 * - `./install.md` / `install.md` → `#/docs/<项目>/install`
 * - `./index.md` → `#/docs/<项目>`
 */
function rewriteWikiUrls(html: string, assetBase: string, pageBase: string): string {
  const assetRoot = assetBase.replace(/\/?$/, '/')
  const pageRoot = pageBase.replace(/\/?$/, '/')

  return html
    .replace(/src="(?!https?:|data:|\/\/|\/)([^"]+)"/g, (_all, p) => {
      return `src="${assetRoot}${p.replace(/^\.\//, '')}"`
    })
    .replace(/href="(?!https?:|data:|\/\/|#|mailto:)([^"]+)"/g, (_all, p) => {
      const clean = p.replace(/^\.\//, '')
      if (/\.(md|markdown)$/i.test(clean)) {
        const slug = clean.replace(/\.(md|markdown)$/i, '').replace(/^\/+/, '')
        if (slug === 'index' || slug.toUpperCase() === 'README') {
          return `href="#${pageRoot.replace(/\/$/, '')}"`
        }
        return `href="#${pageRoot}${slug}"`
      }
      return `href="${assetRoot}${clean}"`
    })
}

/** 渲染 Markdown 文档并提取本页目录。 */
export function renderMarkdown(source: string, options: RenderMarkdownOptions = {}): ReadmeDoc {
  const html = marked(source) as string
  const { html: withIds, toc } = addHeadingIds(html)
  let output = withIds
  if (options.repo) output = rewriteRelativeUrls(output, options.repo)
  if (options.assetBase && options.pageBase) {
    output = rewriteWikiUrls(output, options.assetBase, options.pageBase)
  }
  return { html: output, toc }
}

/** 渲染 README 并提取本页目录。 */
export function getReadmeDoc(id: string, repo?: string): ReadmeDoc {
  const source = getReadmeSource(id)
  if (!source) return { html: '', toc: [] }
  return renderMarkdown(source, { repo })
}

/** 渲染成 HTML；repo 用于把相对图片/链接改写到 GitHub。 */
export function getReadmeHtml(id: string, repo?: string): string {
  return getReadmeDoc(id, repo).html
}
