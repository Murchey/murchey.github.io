<script setup lang="ts">
import { ArrowRight, Github, Globe } from 'lucide-vue-next'
import ProjectIcon from '@/components/ProjectIcon.vue'
import type { ProjectItem } from '@/data/projects'

defineProps<{
  project: ProjectItem
}>()
</script>

<template>
  <article
    class="group relative flex h-full flex-col rounded-lg border border-border bg-surface p-5 transition-colors duration-200 hover:border-foreground/20"
  >
    <div class="flex items-start justify-between gap-3">
      <div class="flex min-w-0 items-center gap-3">
        <div
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-default text-foreground"
        >
          <ProjectIcon :id="project.id" />
        </div>
        <div class="min-w-0">
          <h3 class="truncate text-[15px] font-semibold leading-tight tracking-tight text-foreground">
            <router-link
              :to="`/projects/${project.id}`"
              class="outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-focus"
            >
              {{ project.name }}
            </router-link>
          </h3>
          <p class="mt-1 flex items-center gap-1.5 text-xs text-muted">
            <span v-if="project.version">{{ project.version }}</span>
            <span
              v-if="project.version && project.updatedAt"
              class="h-0.5 w-0.5 rounded-full bg-muted/60"
            />
            <span v-if="project.updatedAt">{{ project.updatedAt }}</span>
          </p>
        </div>
      </div>
      <span v-if="project.platforms[0]" class="chip shrink-0">{{ project.platforms[0] }}</span>
    </div>

    <p class="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{{ project.tagline }}</p>

    <div class="mt-4 flex flex-wrap gap-1.5">
      <span
        v-for="tag in project.tags
          .filter((tag) => !project.platforms.includes(tag))
          .slice(0, 4)"
        :key="tag"
        class="chip chip-outline"
      >
        {{ tag }}
      </span>
    </div>

    <div class="mt-5 flex items-center justify-between border-t border-separator pt-4">
      <span class="inline-flex items-center gap-1 text-sm font-medium text-foreground">
        查看详情
        <ArrowRight class="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
      <div class="relative z-10 flex items-center gap-0.5">
        <a
          v-for="link in project.links"
          :key="link.url"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-btn h-8 w-8"
          :aria-label="link.label"
          :title="link.label"
        >
          <Github v-if="link.type === 'github'" class="h-4 w-4" />
          <Globe v-else class="h-4 w-4" />
        </a>
      </div>
    </div>
  </article>
</template>
