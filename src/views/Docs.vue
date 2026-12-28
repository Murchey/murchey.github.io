<script setup lang="ts">
import { computed, ref } from 'vue'
import { docs, getWikiPages } from '@/lib/docs'
import ProjectIcon from '@/components/ProjectIcon.vue'
import { ArrowRight, BookOpen, Search } from 'lucide-vue-next'

const search = ref('')
const activePlatform = ref('全部')

const platforms = computed(() => Array.from(new Set(docs.flatMap((doc) => doc.platforms))))

const filtered = computed(() => {
  const query = search.value.trim().toLowerCase()
  return docs.filter((doc) => {
    if (activePlatform.value !== '全部' && !doc.platforms.includes(activePlatform.value)) {
      return false
    }
    if (!query) return true
    const haystack = [doc.name, doc.tagline, doc.description, ...doc.tags, ...doc.platforms]
      .join(' ')
      .toLowerCase()
    return haystack.includes(query)
  })
})

function clearFilters() {
  search.value = ''
  activePlatform.value = '全部'
}
</script>

<template>
  <div>
    <section class="border-b border-border bg-surface-secondary/40">
      <div class="container-page py-12 md:py-16">
        <p class="eyebrow">Documentation</p>
        <h1 class="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">文档</h1>
        <p class="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
          每个项目都是一个独立 Wiki：集中查看安装说明、配置指南、功能详解与图片展示。
        </p>
      </div>
    </section>

    <section class="container-page py-10 md:py-14">
      <div class="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div class="relative w-full max-w-sm">
          <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            v-model="search"
            type="search"
            placeholder="搜索文档名称、平台或标签…"
            aria-label="搜索文档"
            class="w-full rounded-md border border-border bg-surface py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-focus/25"
          />
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          <button
            v-for="platform in ['全部', ...platforms]"
            :key="platform"
            type="button"
            class="rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
            :class="
              activePlatform === platform
                ? 'bg-accent text-accent-foreground'
                : 'bg-default text-muted hover:text-foreground'
            "
            @click="activePlatform = platform"
          >
            {{ platform }}
          </button>
        </div>
      </div>

      <div class="mb-4 text-xs text-muted">
        共 {{ filtered.length }} 个项目 Wiki
      </div>

      <div v-if="filtered.length" class="grid gap-4 md:grid-cols-2">
        <router-link
          v-for="doc in filtered"
          :key="doc.id"
          :to="`/docs/${doc.id}`"
          class="group card flex flex-col p-5 transition-colors hover:border-foreground/20 md:p-6"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex min-w-0 items-center gap-3">
              <div
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-default text-foreground"
              >
                <ProjectIcon :id="doc.id" />
              </div>
              <div class="min-w-0">
                <h2 class="truncate text-base font-semibold tracking-tight text-foreground">
                  {{ doc.name }}
                </h2>
                <p class="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
                  <span v-if="doc.version">{{ doc.version }}</span>
                  <span v-if="doc.version && doc.updatedAt" class="h-0.5 w-0.5 rounded-full bg-muted/60" />
                  <span v-if="doc.updatedAt">更新于 {{ doc.updatedAt }}</span>
                </p>
              </div>
            </div>
            <span v-if="doc.platforms[0]" class="chip shrink-0">{{ doc.platforms[0] }}</span>
          </div>

          <p class="mt-3 text-sm leading-relaxed text-muted">{{ doc.tagline }}</p>
          <p class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted/80">
            {{ doc.description }}
          </p>

          <div class="mt-4 flex flex-wrap gap-1.5">
            <span
              v-for="tag in doc.tags.filter((tag) => !doc.platforms.includes(tag)).slice(0, 4)"
              :key="tag"
              class="chip chip-outline"
            >
              {{ tag }}
            </span>
          </div>

          <div class="mt-5 flex items-center justify-between border-t border-separator pt-4">
            <span class="inline-flex items-center gap-1 text-sm font-medium text-foreground">
              进入 Wiki
              <ArrowRight class="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
            <span class="inline-flex items-center gap-1 text-xs text-muted">
              <BookOpen class="h-3.5 w-3.5" />
              {{ getWikiPages(doc).length }} 篇文档
            </span>
          </div>
        </router-link>
      </div>

      <div v-else class="card p-10 text-center">
        <p class="text-sm text-muted">没有找到相关文档</p>
        <button type="button" class="btn btn-outline btn-sm mt-4" @click="clearFilters">
          清除筛选
        </button>
      </div>
    </section>
  </div>
</template>
