<script setup lang="ts">
import { Github, Mail, MapPin } from 'lucide-vue-next'

const skillGroups = [
  { category: '前端', items: ['Vue.js', 'React', 'TypeScript', 'Tailwind CSS'] },
  { category: '后端', items: ['Node.js', 'Java', 'Python', 'MySQL'] },
  { category: '工具', items: ['Git', 'Linux', 'Docker'] },
]

const experiences = [
  { period: '2025 - 至今', role: '某省理工大学学生', company: '某城市理工大学', description: '学习高阶学科知识。' },
  { period: '2022 - 2025', role: '某城市高级中学普通学生', company: '某城市高级中学', description: '负责试卷题目的答案编写和审核，确保题目符合试卷题目要求。' },
  { period: '2019 - 2022', role: '某城市初级中学学生', company: '某城市初级中学', description: '基础学科学习与自然语言学习。' },
]
</script>

<template>
  <div class="container-page py-12 md:py-16">
    <div class="max-w-2xl">
      <p class="eyebrow">About</p>
      <h1 class="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">关于</h1>
      <p class="mt-5 text-[15px] leading-relaxed text-muted">
        我是一名热爱技术的全栈开发者，专注于学习构建 Web 应用和 AI 辅助项目。还在学习 Vue.js、React、TypeScript
        等现代前端技术栈以及 Java、Python 等后端技术栈。
      </p>
      <div class="mt-6 flex flex-wrap items-center gap-2">
        <a href="mailto:murchey@dingtalk.com" class="btn btn-outline btn-sm">
          <Mail class="h-3.5 w-3.5" />
          murchey@dingtalk.com
        </a>
        <a
          href="https://github.com/murchey"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-outline btn-sm"
        >
          <Github class="h-3.5 w-3.5" />
          github.com/murchey
        </a>
        <span class="chip">
          <MapPin class="h-3 w-3" />
          中国
        </span>
      </div>
    </div>

    <div class="mt-12 grid max-w-3xl gap-10 border-t border-border pt-10 md:grid-cols-2">
      <section>
        <h2 class="text-sm font-semibold tracking-tight text-foreground">技能</h2>
        <div class="mt-4 space-y-3">
          <div v-for="group in skillGroups" :key="group.category" class="flex gap-3 text-sm">
            <span class="w-12 shrink-0 pt-0.5 text-muted">{{ group.category }}</span>
            <div class="flex flex-wrap gap-1.5">
              <span v-for="item in group.items" :key="item" class="chip">{{ item }}</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 class="text-sm font-semibold tracking-tight text-foreground">经历</h2>
        <ol class="mt-4 space-y-4">
          <li v-for="exp in experiences" :key="exp.period" class="border-l-2 border-border pl-4">
            <p class="text-xs text-muted">{{ exp.period }}</p>
            <p class="mt-1 text-sm font-medium text-foreground">{{ exp.role }}</p>
            <p class="mt-0.5 text-sm leading-relaxed text-muted">
              {{ exp.company }} · {{ exp.description }}
            </p>
          </li>
        </ol>
      </section>
    </div>
  </div>
</template>
