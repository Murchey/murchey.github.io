<script setup lang="ts">
import { ref, computed, watch, watchEffect, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { docs, findDoc, getWikiPages, getWikiPageContent, wikiHref, type WikiPage } from '@/lib/docs'
import ProjectIcon from '@/components/ProjectIcon.vue'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  ExternalLink,
  FileText,
  Github,
  Globe,
  List,
  X,
} from 'lucide-vue-next'

const route = useRoute()

const doc = computed(() => findDoc(route.params.id as string))
const pages = computed<WikiPage[]>(() => (doc.value ? getWikiPages(doc.value) : []))
const activeSlug = computed(() => (typeof route.params.page === 'string' ? route.params.page : ''))
const page = computed(() => pages.value.find((item) => item.slug === activeSlug.value))
const otherDocs = computed(() => docs.filter((item) => item.id !== doc.value?.id))

const pageIndex = computed(() => (page.value ? pages.value.findIndex((item) => item.slug === page.value?.slug) : -1))
const prevPage = computed(() => (pageIndex.value > 0 ? pages.value[pageIndex.value - 1] : null))
const nextPage = computed(() =>
  pageIndex.value >= 0 && pageIndex.value < pages.value.length - 1 ? pages.value[pageIndex.value + 1] : null
)

const content = computed(() =>
  doc.value && page.value ? getWikiPageContent(doc.value, page.value) : { html: '', toc: [] }
)
const toc = computed(() => content.value.toc)
const docTags = computed(() =>
  doc.value ? doc.value.tags.filter((tag) => !doc.value?.platforms.includes(tag)) : []
)

const contentRef = ref<HTMLElement | null>(null)
const progress = ref(0)
const activeHeading = ref('')
const lightbox = ref<{ src: string; alt: string } | null>(null)

watchEffect(() => {
  if (!doc.value || !page.value) {
    document.title = '文档未找到 · Murchey'
    return
  }
  document.title = page.value.isOverview
    ? `${doc.value.name} · 文档 · Murchey`
    : `${page.value.title} · ${doc.value.name} · Murchey`
})

function updateScrollState() {
  const body = contentRef.value
  if (!body) return

  const top = body.getBoundingClientRect().top + window.scrollY
  const scrolled = window.scrollY + window.innerHeight * 0.35 - top
  progress.value = Math.min(1, Math.max(0, scrolled / Math.max(body.offsetHeight, 1)))

  let current = toc.value[0]?.id ?? ''
  for (const item of toc.value) {
    const el = document.getElementById(item.id)
    if (el && el.getBoundingClientRect().top <= 140) current = item.id
  }
  activeHeading.value = current
}

function scrollToHeading(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  activeHeading.value = id
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function onContentClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (target?.tagName === 'IMG') {
    const img = target as HTMLImageElement
    lightbox.value = { src: img.currentSrc || img.src, alt: img.alt || '' }
    return
  }
  const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
  if (!anchor) return
  const href = anchor.getAttribute('href') || ''
  if (!href.startsWith('#') || href.startsWith('#/')) return
  event.preventDefault()
  let id = href.slice(1)
  try {
    id = decodeURIComponent(id)
  } catch {
    /* 保留原文 */
  }
  scrollToHeading(id)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') lightbox.value = null
}

const onScroll = () => updateScrollState()

watch(
  () => route.fullPath,
  async () => {
    activeHeading.value = ''
    progress.value = 0
    await nextTick()
    updateScrollState()
  }
)

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  window.addEventListener('keydown', onKeydown)
  nextTick(updateScrollState)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div>
    <!-- Reading progress -->
    <div class="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5">
      <div
        class="h-full bg-accent transition-[width] duration-100"
        :style="{ width: `${progress * 100}%` }"
      />
    </div>

    <div class="container-page py-8 md:py-12">
      <!-- 项目不存在 -->
      <div v-if="!doc" class="py-24 text-center">
        <p class="eyebrow">404</p>
        <h1 class="mt-3 text-2xl font-bold tracking-tight text-foreground">文档未找到</h1>
        <p class="mt-3 text-sm text-muted">抱歉，你访问的项目文档不存在或已被移除。</p>
        <router-link to="/docs" class="btn btn-primary mt-6">返回文档中心</router-link>
      </div>

      <div v-else class="grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)_200px]">
        <!-- Wiki 侧栏 -->
        <aside class="hidden lg:block">
          <div class="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
            <router-link
              to="/docs"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-accent"
            >
              <ArrowLeft class="h-3.5 w-3.5" />
              文档中心
            </router-link>

            <div class="mt-4 flex items-start gap-3">
              <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-default text-foreground"
              >
                <ProjectIcon :id="doc.id" />
              </div>
              <div class="min-w-0">
                <p class="text-sm font-semibold leading-snug text-foreground">{{ doc.name }}</p>
                <p class="mt-0.5 text-xs text-muted">
                  <template v-if="doc.version">{{ doc.version }} · </template>项目 Wiki
                </p>
              </div>
            </div>

            <p class="mt-5 mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Wiki 目录
            </p>
            <nav class="space-y-0.5 border-l border-border">
              <router-link
                v-for="item in pages"
                :key="item.slug || 'overview'"
                :to="wikiHref(doc.id, item.slug)"
                class="-ml-px flex items-start gap-2 border-l-2 py-1.5 pl-3 pr-1 text-[13px] leading-snug transition-colors"
                :class="
                  item.slug === activeSlug
                    ? 'border-accent font-medium text-foreground'
                    : 'border-transparent text-muted hover:text-foreground'
                "
              >
                <BookOpen v-if="item.isOverview" class="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <FileText v-else class="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span class="min-w-0">{{ item.title }}</span>
              </router-link>
            </nav>

            <div v-if="otherDocs.length" class="mt-6 border-t border-separator pt-4">
              <p class="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                其他项目
              </p>
              <nav class="space-y-0.5">
                <router-link
                  v-for="item in otherDocs"
                  :key="item.id"
                  :to="wikiHref(item.id, '')"
                  class="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-muted transition-colors hover:bg-default/60 hover:text-foreground"
                >
                  <ProjectIcon :id="item.id" size="sm" class="shrink-0" />
                  <span class="truncate">{{ item.name }}</span>
                </router-link>
              </nav>
            </div>
          </div>
        </aside>

        <!-- Wiki 正文 -->
        <main class="min-w-0 max-w-4xl">
          <nav class="flex flex-wrap items-center gap-1.5 text-sm text-muted" aria-label="面包屑">
            <router-link to="/docs" class="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
              <ArrowLeft class="h-3.5 w-3.5" />
              文档中心
            </router-link>
            <ChevronRight class="h-3.5 w-3.5" />
            <router-link
              :to="wikiHref(doc.id, '')"
              class="transition-colors hover:text-foreground"
            >
              {{ doc.name }}
            </router-link>
            <template v-if="page && !page.isOverview">
              <ChevronRight class="h-3.5 w-3.5" />
              <span class="text-foreground">{{ page.title }}</span>
            </template>
          </nav>

          <div v-if="!page" class="py-20 text-center">
            <p class="eyebrow">404</p>
            <h1 class="mt-3 text-2xl font-bold tracking-tight text-foreground">文档页面未找到</h1>
            <p class="mt-3 text-sm text-muted">这个 Wiki 页面不存在，可能已被移动或删除。</p>
            <router-link :to="wikiHref(doc.id, '')" class="btn btn-primary mt-6">
              返回项目总览
            </router-link>
          </div>

          <template v-else>
            <!-- 项目总览头部 -->
            <header v-if="page.isOverview" class="mt-6 border-b border-border pb-7">
              <div class="flex items-start gap-4">
                <div
                  class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-default text-foreground"
                >
                  <ProjectIcon :id="doc.id" />
                </div>
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <h1 class="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                      {{ doc.name }}
                    </h1>
                    <span v-if="doc.version" class="chip chip-accent">{{ doc.version }}</span>
                    <span class="chip">项目总览</span>
                  </div>
                  <p class="mt-2 text-[15px] leading-relaxed text-muted">{{ doc.tagline }}</p>
                </div>
              </div>

              <div class="mt-5 flex flex-wrap items-center gap-1.5">
                <span v-for="platform in doc.platforms" :key="platform" class="chip">
                  {{ platform }}
                </span>
                <span v-for="tag in docTags" :key="tag" class="chip chip-outline">
                  {{ tag }}
                </span>
                <span v-if="doc.updatedAt" class="chip chip-outline">
                  <Calendar class="h-3 w-3" />
                  更新于 {{ doc.updatedAt }}
                </span>
              </div>

              <div class="mt-5 flex flex-wrap gap-2">
                <router-link :to="`/projects/${doc.id}`" class="btn btn-outline btn-sm">
                  项目主页
                  <ArrowRight class="h-3.5 w-3.5" />
                </router-link>
                <a
                  v-for="link in doc.links"
                  :key="link.url"
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-ghost btn-sm"
                >
                  <Github v-if="link.type === 'github'" class="h-3.5 w-3.5" />
                  <Globe v-else class="h-3.5 w-3.5" />
                  {{ link.label }}
                  <ExternalLink class="h-3 w-3" />
                </a>
              </div>
            </header>

            <!-- 附加文档头部 -->
            <header v-else class="mt-6 border-b border-border pb-7">
              <div class="flex items-center gap-2 text-sm text-muted">
                <ProjectIcon :id="doc.id" size="sm" />
                <span>{{ doc.name }} · Wiki</span>
              </div>
              <h1 class="mt-3 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {{ page.title }}
              </h1>
              <p v-if="page.description" class="mt-3 text-[15px] leading-relaxed text-muted">
                {{ page.description }}
              </p>
              <div class="mt-5 flex flex-wrap gap-2">
                <router-link :to="wikiHref(doc.id, '')" class="btn btn-outline btn-sm">
                  <BookOpen class="h-3.5 w-3.5" />
                  项目总览
                </router-link>
                <router-link :to="`/projects/${doc.id}`" class="btn btn-ghost btn-sm">
                  项目主页
                </router-link>
                <span v-if="page.updatedAt" class="chip chip-outline self-center">
                  <Calendar class="h-3 w-3" />
                  更新于 {{ page.updatedAt }}
                </span>
              </div>
            </header>

            <!-- 移动端导航 -->
            <details class="mt-5 overflow-hidden rounded-lg border border-border bg-surface lg:hidden">
              <summary class="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-medium text-foreground">
                <BookOpen class="h-4 w-4" />
                {{ doc.name }} · Wiki 目录
              </summary>
              <nav class="border-t border-separator p-2">
                <router-link
                  v-for="item in pages"
                  :key="item.slug || 'overview'"
                  :to="wikiHref(doc.id, item.slug)"
                  class="flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors"
                  :class="
                    item.slug === activeSlug
                      ? 'bg-default font-medium text-foreground'
                      : 'text-muted hover:bg-default/60 hover:text-foreground'
                  "
                >
                  <BookOpen v-if="item.isOverview" class="h-4 w-4 shrink-0" />
                  <FileText v-else class="h-4 w-4 shrink-0" />
                  <span class="min-w-0">{{ item.title }}</span>
                </router-link>
                <div v-if="otherDocs.length" class="mt-2 border-t border-separator pt-2">
                  <p class="px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    其他项目
                  </p>
                  <router-link
                    v-for="item in otherDocs"
                    :key="item.id"
                    :to="wikiHref(item.id, '')"
                    class="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-default/60 hover:text-foreground"
                  >
                    <ProjectIcon :id="item.id" size="sm" class="shrink-0" />
                    <span class="min-w-0">{{ item.name }}</span>
                  </router-link>
                </div>
              </nav>
            </details>

            <details
              v-if="toc.length > 2"
              class="mt-3 overflow-hidden rounded-lg border border-border bg-surface lg:hidden"
            >
              <summary class="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-medium text-foreground">
                <List class="h-4 w-4" />
                本页目录
              </summary>
              <nav class="border-t border-separator p-2">
                <button
                  v-for="item in toc"
                  :key="item.id"
                  type="button"
                  class="block w-full rounded-md px-3 py-1.5 text-left text-sm text-muted transition-colors hover:bg-default hover:text-foreground"
                  :class="item.depth === 3 ? 'pl-6' : item.depth === 4 ? 'pl-9' : ''"
                  @click="scrollToHeading(item.id)"
                >
                  {{ item.text }}
                </button>
              </nav>
            </details>

            <article
              ref="contentRef"
              class="prose-doc doc-content mt-8"
              v-html="content.html"
              @click="onContentClick"
            />

            <nav
              v-if="prevPage || nextPage"
              class="mt-12 grid gap-3 border-t border-border pt-8 sm:grid-cols-2"
            >
              <router-link
                v-if="prevPage"
                :to="wikiHref(doc.id, prevPage.slug)"
                class="group card flex flex-col p-4 transition-colors hover:border-foreground/20"
              >
                <span class="eyebrow">上一篇</span>
                <span class="mt-2 flex items-center gap-2 text-sm font-medium leading-snug text-foreground">
                  <ArrowLeft class="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:-translate-x-0.5" />
                  {{ prevPage.title }}
                </span>
              </router-link>
              <router-link
                v-if="nextPage"
                :to="wikiHref(doc.id, nextPage.slug)"
                class="group card flex flex-col p-4 transition-colors hover:border-foreground/20 sm:text-right"
              >
                <span class="eyebrow">下一篇</span>
                <span class="mt-2 flex items-center justify-end gap-2 text-sm font-medium leading-snug text-foreground">
                  {{ nextPage.title }}
                  <ArrowRight class="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
                </span>
              </router-link>
            </nav>
          </template>
        </main>

        <!-- 本页目录 -->
        <aside v-if="page && toc.length" class="hidden lg:block">
          <div class="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
            <p class="eyebrow">本页目录</p>
            <nav class="mt-3 space-y-0.5 border-l border-border">
              <button
                v-for="item in toc"
                :key="item.id"
                type="button"
                class="-ml-px block w-full border-l-2 py-1 text-left text-[13px] leading-snug transition-colors"
                :class="[
                  item.depth === 3 ? 'pl-6' : item.depth === 4 ? 'pl-8' : 'pl-3',
                  activeHeading === item.id
                    ? 'border-accent font-medium text-foreground'
                    : 'border-transparent text-muted hover:text-foreground',
                ]"
                @click="scrollToHeading(item.id)"
              >
                {{ item.text }}
              </button>
            </nav>
          </div>
        </aside>
      </div>
    </div>

    <Teleport to="body">
      <transition name="fade">
        <div
          v-if="lightbox"
          class="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3 bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="图片预览"
          @click="lightbox = null"
        >
          <img
            :src="lightbox.src"
            :alt="lightbox.alt"
            class="max-h-[84vh] max-w-full rounded-lg object-contain shadow-2xl"
            @click.stop
          />
          <p v-if="lightbox.alt" class="max-w-2xl text-center text-sm leading-relaxed text-white/85">
            {{ lightbox.alt }}
          </p>
          <button
            type="button"
            class="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="关闭图片预览"
            @click="lightbox = null"
          >
            <X class="h-4 w-4" />
          </button>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<style scoped>
.doc-content :deep(h1:first-of-type) {
  display: none;
}

.doc-content :deep(img) {
  cursor: zoom-in;
}
</style>
