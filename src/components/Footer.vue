<script setup lang="ts">
import { Github, Mail } from 'lucide-vue-next'

const currentYear = new Date().getFullYear()
/** 备案号由构建时从本地 beian.json 注入，未配置时为空字符串。 */
const icpBeian = __ICP_BEIAN__
/** 公安备案号，同样由本地 beian.json 在构建期注入。 */
const icpPolice = __ICP_POLICE__

const links = [
  { name: '文章', path: '/articles' },
  { name: '项目', path: '/projects' },
  { name: '文档', path: '/docs' },
  { name: '关于', path: '/about' },
]

const socialLinks = [
  { icon: Github, href: 'https://github.com/murchey', label: 'GitHub' },
  { icon: Mail, href: 'mailto:murchey@dingtalk.com', label: 'Email' },
]
</script>

<template>
  <footer class="border-t border-border bg-background">
    <div class="container-page py-10">
      <div class="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <router-link to="/" class="text-base font-bold tracking-tight text-foreground">
            Murchey
          </router-link>
          <p class="mt-1.5 max-w-xs text-sm leading-relaxed text-muted">
            记录关于 AI 办公、软件设计与开发实践的思考，展示持续构建的项目。
          </p>
        </div>

        <div class="flex items-center gap-5">
          <router-link
            v-for="link in links"
            :key="link.path"
            :to="link.path"
            class="text-sm text-muted transition-colors hover:text-foreground"
          >
            {{ link.name }}
          </router-link>
        </div>

        <div class="flex items-center gap-1">
          <a
            v-for="social in socialLinks"
            :key="social.label"
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
            class="icon-btn"
            :aria-label="social.label"
          >
            <component :is="social.icon" class="h-4 w-4" />
          </a>
        </div>
      </div>

      <div class="mt-8 flex flex-col gap-2 border-t border-separator pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {{ currentYear }} Murchey. All rights reserved.</p>
        <div class="flex flex-wrap items-center gap-3">
          <a
            v-if="icpBeian"
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            class="transition-colors hover:text-foreground"
          >
            {{ icpBeian }}
          </a>
          <a
            href="https://beian.mps.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="公安网备案"
            class="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <img src="/beian-gongan.png" alt="公安网备案" class="h-5 w-auto" />
            <span v-if="icpPolice">{{ icpPolice }}</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
