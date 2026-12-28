<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { findProject, projects, type ProjectLink } from '@/data/projects'
import { getReadmeHtml } from '@/data/readmes'
import ProjectIcon from '@/components/ProjectIcon.vue'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Github,
  Globe,
  Calendar,
  ExternalLink,
  Check,
} from 'lucide-vue-next'

const route = useRoute()

const project = computed(() => findProject(route.params.id as string))
const readmeHtml = computed(() =>
  project.value ? getReadmeHtml(project.value.id, project.value.repo) : ''
)
const otherProjects = computed(() =>
  projects.filter((item) => item.id !== project.value?.id)
)
const detailTags = computed(() =>
  project.value
    ? project.value.tags.filter((tag) => !project.value?.platforms.includes(tag))
    : []
)

watchEffect(() => {
  document.title = project.value ? `${project.value.name} · 项目 · Murchey` : '项目未找到 · Murchey'
})

function isPrimaryLink(link: ProjectLink): boolean {
  return project.value?.links[0] === link
}

/**
 * README 里的页内锚点不能用原生跳转：
 * 本站是 hash 路由（#/projects/:id），点击 #xxx 会把路由 hash 顶掉导致页面跳走。
 * 这里拦截点击，自己平滑滚动到对应标题。
 */
function onReadmeClick(event: MouseEvent) {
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
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div class="container-page py-10 md:py-14">
    <router-link
      to="/projects"
      class="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
    >
      <ArrowLeft class="h-4 w-4" />
      返回项目列表
    </router-link>

    <div v-if="!project" class="py-24 text-center">
      <p class="eyebrow">404</p>
      <h1 class="mt-3 text-2xl font-bold tracking-tight text-foreground">项目未找到</h1>
      <p class="mt-3 text-sm text-muted">抱歉，你访问的项目不存在或已被移除。</p>
      <router-link to="/projects" class="btn btn-primary mt-6">返回项目列表</router-link>
    </div>

    <template v-else>
      <header class="mt-8 border-b border-border pb-8">
        <div class="flex items-start gap-4">
          <div
            class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-default text-foreground"
          >
            <ProjectIcon :id="project.id" />
          </div>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {{ project.name }}
              </h1>
              <span v-if="project.version" class="chip chip-accent">{{ project.version }}</span>
            </div>
            <p class="mt-2 text-base text-muted md:text-lg">{{ project.tagline }}</p>
          </div>
        </div>

        <div class="mt-5 flex flex-wrap items-center gap-1.5">
          <span v-for="platform in project.platforms" :key="platform" class="chip">
            {{ platform }}
          </span>
          <span
            v-for="tag in detailTags"
            :key="tag"
            class="chip chip-outline"
          >
            {{ tag }}
          </span>
          <span v-if="project.updatedAt" class="chip chip-outline">
            <Calendar class="h-3 w-3" />
            更新于 {{ project.updatedAt }}
          </span>
        </div>

        <div class="mt-6 flex flex-wrap gap-3">
          <a
            v-for="link in project.links"
            :key="link.url"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="btn"
            :class="isPrimaryLink(link) ? 'btn-primary' : 'btn-outline'"
          >
            <Github v-if="link.type === 'github'" class="h-4 w-4" />
            <Globe v-else class="h-4 w-4" />
            {{ link.label }}
            <ExternalLink class="h-3.5 w-3.5" />
          </a>
          <a
            v-if="project.repo"
            :href="project.repo"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-ghost"
          >
            <Github class="h-4 w-4" />
            源码仓库
          </a>
          <router-link
            v-if="readmeHtml"
            :to="`/docs/${project.id}`"
            class="btn btn-outline"
          >
            <BookOpen class="h-4 w-4" />
            打开项目 Wiki
          </router-link>
        </div>
      </header>

      <p class="mt-8 max-w-3xl text-[15px] leading-relaxed text-muted">
        {{ project.description }}
      </p>

      <section v-if="project.features.length" class="mt-10">
        <p class="eyebrow">Features</p>
        <h2 class="mt-2 text-xl font-bold tracking-tight text-foreground md:text-2xl">核心特性</h2>
        <ul class="mt-4 grid gap-2 sm:grid-cols-2">
          <li
            v-for="feature in project.features"
            :key="feature"
            class="flex items-start gap-2.5 rounded-md border border-border bg-surface px-3.5 py-3 text-sm leading-relaxed"
          >
            <Check class="mt-0.5 h-4 w-4 shrink-0 text-success" />
            <span class="text-foreground/85">{{ feature }}</span>
          </li>
        </ul>
      </section>

      <section class="mt-12">
        <div class="flex items-end justify-between gap-4 border-b border-border pb-4">
          <div>
            <p class="eyebrow">Documentation</p>
            <h2 class="mt-2 text-xl font-bold tracking-tight text-foreground md:text-2xl">项目文档</h2>
          </div>
          <router-link
            v-if="readmeHtml"
            :to="`/docs/${project.id}`"
            class="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
          >
            项目 Wiki
            <ArrowRight class="h-3.5 w-3.5" />
          </router-link>
        </div>
        <div class="card mt-6 p-5 md:p-8">
          <div
            v-if="readmeHtml"
            class="prose-doc readme"
            v-html="readmeHtml"
            @click="onReadmeClick"
          />
          <p v-else class="text-sm text-muted">这个项目暂时没有文档，请前往源码仓库查看。</p>
        </div>
      </section>

      <section class="mt-12 border-t border-border pt-8">
        <p class="eyebrow">More projects</p>
        <div class="mt-4 flex flex-wrap gap-2">
          <router-link
            v-for="item in otherProjects"
            :key="item.id"
            :to="`/projects/${item.id}`"
            class="btn btn-outline btn-sm"
          >
            {{ item.name }}
          </router-link>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.readme :deep(h1:first-child) {
  display: none;
}
</style>
