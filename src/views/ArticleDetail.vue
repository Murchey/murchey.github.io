<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { getArticleById, getArticles, type Article } from '@/lib/markdown'
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  List,
  Loader2,
  Tag,
} from 'lucide-vue-next'

const route = useRoute()

const article = ref<Article | null>(null)
const allArticles = ref<Article[]>([])
const loading = ref(true)
const progress = ref(0)
const activeHeading = ref('')
const articleBodyRef = ref<HTMLElement | null>(null)

const articleId = computed(() => route.params.id as string)
const currentIndex = computed(() => allArticles.value.findIndex((item) => item.id === articleId.value))
const newerArticle = computed(() =>
  currentIndex.value > 0 ? allArticles.value[currentIndex.value - 1] : null
)
const olderArticle = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < allArticles.value.length - 1
    ? allArticles.value[currentIndex.value + 1]
    : null
)

async function loadArticle() {
  loading.value = true
  activeHeading.value = ''
  progress.value = 0
  try {
    const [found, list] = await Promise.all([getArticleById(articleId.value), getArticles()])
    article.value = found ?? null
    allArticles.value = list
    document.title = found ? `${found.title} · Murchey` : '文章未找到 · Murchey'
  } catch (error) {
    console.error('Failed to load article:', error)
    article.value = null
  } finally {
    loading.value = false
    await nextTick()
    updateScrollState()
  }
}

function updateScrollState() {
  const body = articleBodyRef.value
  if (!body) return

  const top = body.getBoundingClientRect().top + window.scrollY
  const scrolled = window.scrollY + window.innerHeight * 0.35 - top
  progress.value = Math.min(1, Math.max(0, scrolled / Math.max(body.offsetHeight, 1)))

  const headings = article.value?.toc ?? []
  let current = headings[0]?.id ?? ''
  for (const heading of headings) {
    const el = document.getElementById(heading.id)
    if (el && el.getBoundingClientRect().top <= 140) {
      current = heading.id
    }
  }
  activeHeading.value = current
}

function onScroll() {
  updateScrollState()
}

function scrollToHeading(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  activeHeading.value = id
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function onContentClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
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

watch(articleId, loadArticle)

onMounted(() => {
  loadArticle()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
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

    <div class="container-page py-10 md:py-14">
      <router-link to="/articles" class="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground">
        <ArrowLeft class="h-4 w-4" />
        返回文章列表
      </router-link>

      <div v-if="loading" class="flex items-center justify-center py-24">
        <Loader2 class="h-6 w-6 animate-spin text-muted" />
      </div>

      <div
        v-else-if="article"
        class="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_220px]"
      >
        <article class="min-w-0 max-w-3xl">
          <header class="border-b border-border pb-8">
            <div class="flex flex-wrap gap-1.5">
              <span v-for="tag in article.tags" :key="tag" class="chip">
                <Tag class="h-3 w-3" />
                {{ tag }}
              </span>
            </div>

            <h1 class="mt-4 text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground md:text-[2.6rem]">
              {{ article.title }}
            </h1>

            <p class="mt-4 text-base leading-relaxed text-muted md:text-lg">
              {{ article.description }}
            </p>

            <div class="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted">
              <span class="flex items-center gap-1.5">
                <Calendar class="h-4 w-4" />
                {{ article.date }}
              </span>
              <span class="flex items-center gap-1.5">
                <Clock class="h-4 w-4" />
                {{ article.readTime }}
              </span>
            </div>
          </header>

          <details
            v-if="article.toc.length > 2"
            class="mt-6 overflow-hidden rounded-lg border border-border bg-surface lg:hidden"
          >
            <summary class="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-medium text-foreground">
              <List class="h-4 w-4" />
              目录
            </summary>
            <nav class="border-t border-separator p-2">
              <button
                v-for="item in article.toc"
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

          <div
            ref="articleBodyRef"
            class="prose-doc article-content mt-8"
            v-html="article.html"
            @click="onContentClick"
          />

          <footer class="mt-12 border-t border-border pt-8">
            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex flex-wrap gap-1.5">
                <span v-for="tag in article.tags" :key="tag" class="chip chip-outline">
                  #{{ tag }}
                </span>
              </div>
              <a
                v-if="article.projectUrl"
                :href="article.projectUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
              >
                <ExternalLink class="h-4 w-4" />
                查看项目
              </a>
            </div>

            <nav v-if="newerArticle || olderArticle" class="mt-8 grid gap-3 sm:grid-cols-2">
              <router-link
                v-if="newerArticle"
                :to="`/articles/${newerArticle.id}`"
                class="group card p-4 transition-colors hover:border-foreground/20"
              >
                <span class="eyebrow">较新文章</span>
                <span class="mt-2 flex items-start gap-2 text-sm font-medium leading-snug text-foreground">
                  {{ newerArticle.title }}
                  <ArrowLeft class="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:-translate-x-0.5" />
                </span>
              </router-link>
              <router-link
                v-if="olderArticle"
                :to="`/articles/${olderArticle.id}`"
                class="group card p-4 transition-colors hover:border-foreground/20 sm:text-right"
              >
                <span class="eyebrow">较早文章</span>
                <span class="mt-2 flex items-start justify-end gap-2 text-sm font-medium leading-snug text-foreground">
                  {{ olderArticle.title }}
                  <ArrowRight class="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
                </span>
              </router-link>
            </nav>
          </footer>
        </article>

        <aside v-if="article.toc.length" class="hidden lg:block">
          <div class="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
            <p class="eyebrow">目录</p>
            <nav class="mt-3 space-y-0.5 border-l border-border">
              <button
                v-for="item in article.toc"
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

      <div v-else class="py-24 text-center">
        <p class="eyebrow">404</p>
        <h1 class="mt-3 text-2xl font-bold tracking-tight text-foreground">文章未找到</h1>
        <p class="mt-3 text-sm text-muted">抱歉，你访问的文章不存在或已被移除。</p>
        <router-link to="/articles" class="btn btn-primary mt-6">返回文章列表</router-link>
      </div>
    </div>
  </div>
</template>
