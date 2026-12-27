import { marked } from 'marked'

export interface TocItem {
  id: string
  text: string
  depth: number
}

export interface ArticleMeta {
  id: string
  title: string
  description: string
  date: string
  tags: string[]
  readTime: string
  projectUrl?: string
}

export interface Article extends ArticleMeta {
  content: string
  html: string
  toc: TocItem[]
}

const markdownModules = import.meta.glob<string>('/src/data/*.md', {
  query: '?raw',
  import: 'default',
})

const metadataModules = import.meta.glob<{ default: Partial<ArticleMeta> }>(
  '/src/data/*.meta.ts',
  { eager: true }
)

function parseFrontmatter(content: string): {
  meta: Partial<ArticleMeta>
  body: string
} {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/
  const match = content.match(frontmatterRegex)

  if (!match) {
    return { meta: {}, body: content }
  }

  const frontmatter = match[1]
  const body = match[2]
  const meta: Partial<ArticleMeta> = {}

  frontmatter.split('\n').forEach((line) => {
    const [key, ...valueParts] = line.split(':')

    if (key && valueParts.length > 0) {
      const value = valueParts.join(':').trim()
      const trimmedKey = key.trim()

      if (trimmedKey === 'tags') {
        meta.tags = value
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      } else if (
        trimmedKey === 'title' ||
        trimmedKey === 'description' ||
        trimmedKey === 'date' ||
        trimmedKey === 'readTime' ||
        trimmedKey === 'projectUrl'
      ) {
        ;(meta as Record<string, string>)[trimmedKey] = value
      }
    }
  })

  return { meta, body }
}

function generateId(filename: string): string {
  return filename.replace(/\.md$/, '').replace(/^.*\//, '')
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
}

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

/** 给正文标题注入 id，并提取目录。 */
function addHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const seen = new Map<string, number>()
  const toc: TocItem[] = []

  const result = html.replace(/<h([2-4])>([\s\S]*?)<\/h\1>/g, (_all, depthStr, inner) => {
    const depth = Number(depthStr)
    const text = decodeEntities(inner.replace(/<[^>]+>/g, '')).trim()
    if (!text) return `<h${depth}>${inner}</h${depth}>`

    let slug = slugify(text) || `section-${toc.length + 1}`
    const count = seen.get(slug) ?? 0
    seen.set(slug, count + 1)
    if (count > 0) slug = `${slug}-${count}`

    toc.push({ id: slug, text, depth })
    return `<h${depth} id="${slug}">${inner}</h${depth}>`
  })

  return { html: result, toc }
}

/** 正文外链在新标签页打开。 */
function externalizeLinks(html: string): string {
  return html.replace(/<a href="(https?:\/\/[^"]+)"([^>]*)>/g, (_all, href, rest) => {
    if (/target=/.test(rest)) return `<a href="${href}"${rest}>`
    return `<a href="${href}"${rest} target="_blank" rel="noopener noreferrer">`
  })
}

function estimateReadTime(body: string): string {
  const cjk = (body.match(/[\u4e00-\u9fff]/g) || []).length
  const words = body
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length
  return `${Math.max(1, Math.ceil(cjk / 400 + words / 200))} 分钟`
}

export async function loadArticles(): Promise<Article[]> {
  const articles: Article[] = []

  for (const path in markdownModules) {
    const id = generateId(path)
    const content = await markdownModules[path]()
    const { meta, body } = parseFrontmatter(content)

    const metaPath = path.replace('.md', '.meta.ts')

    if (metadataModules[metaPath]) {
      Object.assign(meta, metadataModules[metaPath].default)
    }

    const title = meta.title || id

    const description =
      meta.description ||
      body.substring(0, 150).replace(/[#*`\[\]]/g, '') + '...'

    const date =
      meta.date || new Date().toISOString().split('T')[0]

    const tags = meta.tags || []

    const readTime = meta.readTime || estimateReadTime(body)

    const { html, toc } = addHeadingIds(marked(body) as string)

    articles.push({
      id,
      title,
      description,
      date,
      tags,
      readTime,
      projectUrl: meta.projectUrl,
      content: body,
      html: externalizeLinks(html),
      toc,
    })
  }

  articles.sort(
    (a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return articles
}

let articlesCache: Article[] | null = null

export async function getArticles(): Promise<Article[]> {
  if (!articlesCache) {
    articlesCache = await loadArticles()
  }

  return articlesCache
}

export async function getArticleById(
  id: string
): Promise<Article | undefined> {
  const articles = await getArticles()

  return articles.find((a) => a.id === id)
}
