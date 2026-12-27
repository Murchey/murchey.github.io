<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { getArticles, type Article } from '@/lib/markdown'
import { projects } from '@/data/projects'
import ProjectCard from '@/components/ProjectCard.vue'
import {
  ArrowRight,
  Calendar,
  Clock,
  Github,
  Mail,
  Tag,
} from 'lucide-vue-next'

const articles = ref<Article[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    articles.value = await getArticles()
  } finally {
    loading.value = false
  }
})

const featuredArticle = computed(() => articles.value[0])
const moreArticles = computed(() => articles.value.slice(1, 3))
const featuredProjects = computed(() => projects.slice(0, 6))

const skillTags = ['Vue.js', 'TypeScript', 'Java', 'Python', 'Git']
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="border-b border-border">
      <div class="container-page pb-14 pt-16 md:pb-20 md:pt-24">
        <div class="max-w-3xl">
          <p class="eyebrow flex items-center gap-2">
            <span class="h-1.5 w-1.5 rounded-full bg-success" />
            Murchey · 文章与项目
          </p>
          <h1 class="mt-5 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-5xl md:text-6xl">
            记录思考，<br class="hidden sm:block" />展示作品。
          </h1>
          <p class="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            收录关于 AI 办公、软件设计与开发实践的文章，以及我参与构建的开源项目。
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <router-link to="/articles" class="btn btn-primary btn-lg">
              阅读文章
              <ArrowRight class="h-4 w-4" />
            </router-link>
            <router-link to="/projects" class="btn btn-outline btn-lg">
              浏览项目
            </router-link>
          </div>
          <div class="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span>
              <strong class="font-semibold text-foreground">{{ articles.length }}</strong> 篇文章
            </span>
            <span class="h-3 w-px bg-border" />
            <span>
              <strong class="font-semibold text-foreground">{{ projects.length }}</strong> 个项目
            </span>
            <span class="h-3 w-px bg-border" />
            <span>持续更新中</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Latest articles -->
    <section class="container-page py-14 md:py-20">
      <div class="mb-8 flex items-end justify-between gap-4">
        <div>
          <p class="eyebrow">Writing</p>
          <h2 class="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            最新文章
          </h2>
        </div>
        <router-link to="/articles" class="btn btn-ghost btn-sm">
          全部文章
          <ArrowRight class="h-3.5 w-3.5" />
        </router-link>
      </div>

      <div v-if="loading" class="grid gap-4">
        <div class="card h-56 animate-pulse bg-default/40" />
        <div class="grid gap-4 md:grid-cols-2">
          <div class="card h-44 animate-pulse bg-default/40" />
          <div class="card h-44 animate-pulse bg-default/40" />
        </div>
      </div>

      <div v-else-if="articles.length" class="space-y-4">
        <router-link
          v-if="featuredArticle"
          :to="`/articles/${featuredArticle.id}`"
          class="group card block p-6 transition-colors hover:border-foreground/20 md:p-8"
        >
          <div class="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span class="chip chip-accent">最新</span>
            <span class="flex items-center gap-1.5">
              <Calendar class="h-3.5 w-3.5" />
              {{ featuredArticle.date }}
            </span>
            <span class="flex items-center gap-1.5">
              <Clock class="h-3.5 w-3.5" />
              {{ featuredArticle.readTime }}
            </span>
          </div>
          <h3
            class="mt-4 text-2xl font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-foreground/80 md:text-3xl"
          >
            {{ featuredArticle.title }}
          </h3>
          <p class="mt-3 max-w-3xl text-sm leading-relaxed text-muted md:text-[15px]">
            {{ featuredArticle.description }}
          </p>
          <div class="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div class="flex flex-wrap gap-1.5">
              <span v-for="tag in featuredArticle.tags" :key="tag" class="chip">
                <Tag class="h-3 w-3" />
                {{ tag }}
              </span>
            </div>
            <span class="inline-flex items-center gap-1 text-sm font-medium text-foreground">
              阅读全文
              <ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </router-link>

        <div v-if="moreArticles.length" class="grid gap-4 md:grid-cols-2">
          <router-link
            v-for="article in moreArticles"
            :key="article.id"
            :to="`/articles/${article.id}`"
            class="group card flex flex-col p-6 transition-colors hover:border-foreground/20"
          >
            <div class="flex items-center gap-3 text-xs text-muted">
              <span class="flex items-center gap-1.5">
                <Calendar class="h-3.5 w-3.5" />
                {{ article.date }}
              </span>
              <span class="flex items-center gap-1.5">
                <Clock class="h-3.5 w-3.5" />
                {{ article.readTime }}
              </span>
            </div>
            <h3 class="mt-3 text-lg font-semibold leading-snug tracking-tight text-foreground">
              {{ article.title }}
            </h3>
            <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
              {{ article.description }}
            </p>
            <div class="mt-4 flex flex-wrap gap-1.5">
              <span v-for="tag in article.tags.slice(0, 3)" :key="tag" class="chip chip-outline">
                {{ tag }}
              </span>
            </div>
          </router-link>
        </div>
      </div>

      <div v-else class="card p-8 text-center text-sm text-muted">暂无文章</div>
    </section>

    <!-- Projects -->
    <section class="border-y border-border bg-surface-secondary/50">
      <div class="container-page py-14 md:py-20">
        <div class="mb-8 flex items-end justify-between gap-4">
          <div>
            <p class="eyebrow">Projects</p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              精选项目
            </h2>
          </div>
          <router-link to="/projects" class="btn btn-ghost btn-sm">
            全部项目
            <ArrowRight class="h-3.5 w-3.5" />
          </router-link>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ProjectCard v-for="project in featuredProjects" :key="project.id" :project="project" />
        </div>
      </div>
    </section>

    <!-- About strip -->
    <section class="container-page py-14 md:py-20">
      <div class="card flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div class="max-w-2xl">
          <p class="eyebrow">About</p>
          <h2 class="mt-2 text-xl font-bold tracking-tight text-foreground md:text-2xl">
            关于 Murchey
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-muted md:text-[15px]">
            热爱技术的全栈开发者，专注于学习构建 Web 应用和 AI 辅助项目。还在学习 Vue.js、React、TypeScript
            等现代前端技术栈以及 Java、Python 等后端技术栈。
          </p>
          <div class="mt-4 flex flex-wrap gap-1.5">
            <span v-for="tag in skillTags" :key="tag" class="chip">{{ tag }}</span>
          </div>
        </div>
        <div class="flex shrink-0 items-center gap-2">
          <router-link to="/about" class="btn btn-outline">了解更多</router-link>
          <a
            href="mailto:murchey@dingtalk.com"
            class="icon-btn border border-border"
            aria-label="Email"
          >
            <Mail class="h-4 w-4" />
          </a>
          <a
            href="https://github.com/murchey"
            target="_blank"
            rel="noopener noreferrer"
            class="icon-btn border border-border"
            aria-label="GitHub"
          >
            <Github class="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
