<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { getArticles, type Article } from '@/lib/markdown'
import { Clock, ArrowRight } from 'lucide-vue-next'

const articles = ref<Article[]>([])
const loading = ref(true)
const activeTag = ref('全部')

onMounted(async () => {
  try {
    articles.value = await getArticles()
  } catch (error) {
    console.error('Failed to load articles:', error)
  } finally {
    loading.value = false
  }
})

const tags = computed(() => {
  const set = new Set<string>()
  articles.value.forEach((article) => article.tags.forEach((tag) => set.add(tag)))
  return ['全部', ...set]
})

const filtered = computed(() =>
  activeTag.value === '全部'
    ? articles.value
    : articles.value.filter((article) => article.tags.includes(activeTag.value))
)
</script>

<template>
  <div>
    <section class="border-b border-border bg-surface-secondary/40">
      <div class="container-page py-12 md:py-16">
        <p class="eyebrow">Articles</p>
        <h1 class="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">文章</h1>
        <p class="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
          关于 AI 办公、软件设计与开发实践的长期记录。
        </p>
      </div>
    </section>

    <section class="container-page py-10 md:py-14">
      <div v-if="!loading && articles.length" class="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="tag in tags"
            :key="tag"
            type="button"
            class="rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
            :class="
              activeTag === tag
                ? 'bg-accent text-accent-foreground'
                : 'bg-default text-muted hover:text-foreground'
            "
            @click="activeTag = tag"
          >
            {{ tag }}
          </button>
        </div>
        <span class="text-xs text-muted">共 {{ filtered.length }} 篇</span>
      </div>

      <div v-if="loading" class="space-y-3">
        <div v-for="n in 3" :key="n" class="card h-36 animate-pulse bg-default/40" />
      </div>

      <div
        v-else-if="filtered.length"
        class="divide-y divide-separator overflow-hidden rounded-lg border border-border bg-surface"
      >
        <router-link
          v-for="(article, index) in filtered"
          :key="article.id"
          :to="`/articles/${article.id}`"
          class="group flex flex-col gap-3 p-5 transition-colors hover:bg-default/40 md:flex-row md:items-start md:gap-8 md:p-6"
        >
          <div class="shrink-0 md:w-28">
            <p class="text-sm font-medium tabular-nums text-foreground">{{ article.date }}</p>
            <p class="mt-1 flex items-center gap-1.5 text-xs text-muted">
              <Clock class="h-3.5 w-3.5" />
              {{ article.readTime }}
            </p>
            <span
              v-if="index === 0 && activeTag === '全部'"
              class="chip chip-accent mt-2"
            >
              最新
            </span>
          </div>

          <div class="min-w-0 flex-1">
            <h2 class="text-lg font-semibold leading-snug tracking-tight text-foreground md:text-xl">
              {{ article.title }}
            </h2>
            <p class="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
              {{ article.description }}
            </p>
            <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap gap-1.5">
                <span v-for="tag in article.tags" :key="tag" class="chip chip-outline">
                  #{{ tag }}
                </span>
              </div>
              <span class="inline-flex items-center gap-1 text-sm font-medium text-foreground">
                阅读全文
                <ArrowRight class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </router-link>
      </div>

      <div v-else class="card p-10 text-center text-sm text-muted">暂无文章</div>
    </section>
  </div>
</template>
