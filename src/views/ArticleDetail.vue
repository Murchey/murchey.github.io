<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getArticleById, type Article } from '@/lib/markdown'
import { gsap } from 'gsap'
import { Calendar, Clock, Tag, ArrowLeft, ExternalLink, Loader2 } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

const article = ref<Article | null>(null)
const loading = ref(true)
const pageRef = ref<HTMLDivElement | null>(null)
let ctx: gsap.Context

const articleId = computed(() => route.params.id as string)

onMounted(async () => {
  try {
    const found = await getArticleById(articleId.value)
    if (found) {
      article.value = found
    }
  } catch (error) {
    console.error('Failed to load article:', error)
  } finally {
    loading.value = false
    await nextTick()
    if (!pageRef.value) return
    ctx = gsap.context(() => {
      gsap.set('.article-detail-content', { y: 20, opacity: 0 })
      gsap.to('.article-detail-content', { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' })
    }, pageRef.value)
  }
})

onUnmounted(() => {
  ctx?.revert()
})

function goBack() {
  router.push('/articles')
}
</script>

<template>
  <div ref="pageRef" class="mx-auto max-w-4xl px-4 py-20">
    <div v-if="loading" class="flex items-center justify-center py-20">
      <Loader2 class="h-8 w-8 animate-spin text-muted-foreground" />
    </div>

    <div v-else-if="article" class="article-detail-content">
      <button
        class="mb-8 flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        @click="goBack"
      >
        <ArrowLeft class="h-4 w-4" />
        返回文章列表
      </button>

      <article class="prose prose-lg dark:prose-invert max-w-none">
        <header class="mb-12">
          <h1 class="mb-4 text-4xl font-bold text-foreground">{{ article.title }}</h1>

          <div class="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span class="flex items-center gap-1">
              <Calendar class="h-4 w-4" />
              {{ article.date }}
            </span>
            <span class="flex items-center gap-1">
              <Clock class="h-4 w-4" />
              {{ article.readTime }}
            </span>
          </div>

          <div class="mt-4 flex flex-wrap gap-2">
            <span
              v-for="tag in article.tags"
              :key="tag"
              class="flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
            >
              <Tag class="h-3 w-3" />
              {{ tag }}
            </span>
          </div>
        </header>

        <div
          class="article-content"
          v-html="article.html"
        />

        <footer class="mt-12 border-t border-border pt-8">
          <div class="flex items-center justify-between">
            <p class="text-sm text-muted-foreground">
              感谢阅读，欢迎交流讨论
            </p>
            <a
              v-if="article.projectUrl"
              :href="article.projectUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ExternalLink class="h-4 w-4" />
              查看项目
            </a>
          </div>
        </footer>
      </article>
    </div>

    <div v-else class="article-detail-content py-20 text-center">
      <h2 class="text-2xl font-bold text-foreground">文章未找到</h2>
      <p class="mt-4 text-muted-foreground">抱歉，您访问的文章不存在</p>
      <button
        class="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
        @click="goBack"
      >
        <ArrowLeft class="h-4 w-4" />
        返回文章列表
      </button>
    </div>
  </div>
</template>

<style scoped>
.article-content :deep(h2) {
  margin-top: 3rem;
  margin-bottom: 1.25rem;
  padding-bottom: 0.6rem;
  border-bottom: 1px solid var(--border);
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--foreground);
}

.article-content :deep(h3) {
  margin-top: 2rem;
  margin-bottom: 0.9rem;
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.45;
  color: var(--foreground);
}

.article-content :deep(p) {
  margin-bottom: 1rem;
  line-height: 1.85;
  color: var(--muted-foreground);
}

.article-content :deep(strong) {
  font-weight: 600;
  color: var(--foreground);
}

.article-content :deep(a) {
  color: var(--primary);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
}

.article-content :deep(code) {
  padding: 0.125rem 0.375rem;
  border-radius: 0.35rem;
  background: var(--muted);
  color: var(--foreground);
  font-size: 0.875em;
}

.article-content :deep(pre) {
  max-width: 100%;
  margin: 1.25rem 0 1.5rem;
  padding: 1rem 1.1rem;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  -webkit-overflow-scrolling: touch;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--muted);
  background: color-mix(in oklab, var(--muted) 65%, var(--card));
  color: var(--foreground);
  font-size: 0.875rem;
  line-height: 1.75;
  tab-size: 2;
  scrollbar-width: thin;
  scrollbar-color: var(--border) transparent;
}

.article-content :deep(pre code) {
  display: block;
  padding: 0;
  border-radius: 0;
  background: transparent;
  color: inherit;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  font-size: inherit;
  line-height: inherit;
  white-space: pre;
  word-break: normal;
  overflow-wrap: normal;
}

.article-content :deep(pre code.language-text),
.article-content :deep(pre code.language-txt),
.article-content :deep(pre code.language-plaintext) {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.article-content :deep(ul),
.article-content :deep(ol) {
  margin: 0.75rem 0 1.25rem;
  padding-left: 1.5rem;
}

.article-content :deep(ul) {
  list-style: disc;
}

.article-content :deep(ol) {
  list-style: decimal;
}

.article-content :deep(li) {
  margin-bottom: 0.55rem;
  padding-left: 0.25rem;
  line-height: 1.8;
  color: var(--muted-foreground);
}

.article-content :deep(li::marker) {
  color: var(--primary);
  font-weight: 600;
}

.article-content :deep(li > p) {
  margin-bottom: 0.5rem;
}

.article-content :deep(blockquote) {
  margin: 1.5rem 0;
  padding: 0.9rem 1.2rem;
  border-left: 3px solid var(--primary);
  border-radius: 0 0.75rem 0.75rem 0;
  background: var(--muted);
  background: color-mix(in oklab, var(--primary) 8%, var(--muted));
  color: var(--muted-foreground);
}

.article-content :deep(blockquote p) {
  margin-bottom: 0;
  color: inherit;
}

.article-content :deep(blockquote strong) {
  color: var(--foreground);
}

.article-content :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 1.25rem auto 1.75rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--card);
  box-shadow: 0 12px 32px -20px rgb(0 0 0 / 0.45);
}

.article-content :deep(hr) {
  margin: 2rem 0;
  border-color: var(--border);
}

.article-content :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1.25rem 0;
  font-size: 0.875rem;
}

.article-content :deep(th),
.article-content :deep(td) {
  padding: 0.75rem;
  border: 1px solid var(--border);
  text-align: left;
  color: var(--muted-foreground);
}

.article-content :deep(th) {
  color: var(--foreground);
  font-weight: 600;
}

.article-content :deep(tr:nth-child(even)) {
  background: var(--muted);
}

@media (max-width: 640px) {
  .article-content :deep(h2) {
    margin-top: 2.5rem;
    font-size: 1.4rem;
  }

  .article-content :deep(h3) {
    font-size: 1.15rem;
  }

  .article-content :deep(img) {
    margin: 1rem auto 1.5rem;
  }

  .article-content :deep(pre) {
    margin: 1rem 0 1.25rem;
    padding: 0.85rem 0.9rem;
    font-size: 0.85rem;
  }
}
</style>
