import { projects, type ProjectItem } from '@/data/projects'
import { getReadmeSource, getReadmeDoc, renderMarkdown, type ReadmeDoc } from '@/data/readmes'

export type DocEntry = ProjectItem

export interface WikiPage {
  /** 路由 slug；总览页为空字符串。 */
  slug: string
  title: string
  description: string
  order: number
  group: string
  source: string
  isOverview: boolean
  updatedAt?: string
}

const pageModules = import.meta.glob<string>('../data/docs/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

function parseFrontmatter(source: string): { data: Record<string, string>; body: string } {
  const match = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/)
  if (!match) return { data: {}, body: source }
  const data: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const index = line.indexOf(':')
    if (index <= 0) continue
    data[line.slice(0, index).trim()] = line.slice(index + 1).trim()
  }
  return { data, body: match[2] }
}

const extraPages = new Map<string, WikiPage[]>()

for (const path in pageModules) {
  const match = path.match(/\.\.\/data\/docs\/([^/]+)\/([^/]+)\.md$/)
  if (!match) continue
  const projectId = match[1]
  const slug = match[2]
  const { data, body } = parseFrontmatter(pageModules[path])
  const heading = body.match(/^#\s+(.+)$/m)?.[1]?.trim()
  const order = Number(data.order)
  const page: WikiPage = {
    slug,
    title: data.title || heading || slug,
    description: data.description || '',
    order: Number.isFinite(order) && data.order !== '' ? order : 100,
    group: data.group || '',
    source: body,
    isOverview: false,
    updatedAt: data.updated || data.date || undefined,
  }
  const list = extraPages.get(projectId) ?? []
  list.push(page)
  extraPages.set(projectId, list)
}

/** 有 README 文档的项目集合，供文档中心使用。 */
export const docs: DocEntry[] = projects.filter((project) => getReadmeSource(project.id) !== '')

export function findDoc(id: string): DocEntry | undefined {
  return docs.find((doc) => doc.id === id)
}

/** 某个项目的全部 Wiki 页面：项目总览（README）在前，附加文档按 order 排序。 */
export function getWikiPages(project: DocEntry): WikiPage[] {
  const pages: WikiPage[] = []
  const readme = getReadmeSource(project.id)
  if (readme) {
    pages.push({
      slug: '',
      title: '项目总览',
      description: project.tagline,
      order: 0,
      group: '',
      source: readme,
      isOverview: true,
      updatedAt: project.updatedAt,
    })
  }
  const extras = [...(extraPages.get(project.id) ?? [])].sort(
    (a, b) => a.order - b.order || a.title.localeCompare(b.title, 'zh-CN')
  )
  pages.push(...extras)
  return pages
}

export function findWikiPage(project: DocEntry, slug: string): WikiPage | undefined {
  return getWikiPages(project).find((page) => page.slug === slug)
}

/** 渲染 Wiki 页面内容与目录。 */
export function getWikiPageContent(project: DocEntry, page: WikiPage): ReadmeDoc {
  if (page.isOverview) return getReadmeDoc(project.id, project.repo)
  return renderMarkdown(page.source, {
    assetBase: `/docs/${project.id}/`,
    pageBase: `/docs/${project.id}/`,
  })
}

/** Wiki 页面的前端路由地址。 */
export function wikiHref(projectId: string, slug: string): string {
  return slug ? `/docs/${projectId}/${slug}` : `/docs/${projectId}`
}
