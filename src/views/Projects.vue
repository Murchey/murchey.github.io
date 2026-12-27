<script setup lang="ts">
import { ref, onMounted } from 'vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { projects } from '@/data/projects'
import { fetchMultipleRepos, getLanguageColor, type GitHubRepo } from '@/lib/github'
import { Star, GitFork, Github, Loader2 } from 'lucide-vue-next'

interface RepoItem {
  name: string
  repo: string
  owner: string
  collaboration?: boolean
  description: string
  tags: string[]
  github: string
  language: string | null
  stars: number
  forks: number
}

const repos = ref<RepoItem[]>([
  {
    name: 'Weasel Skin Studio',
    repo: 'weasel-skin-studio',
    owner: 'Murchey',
    description: '小狼毫输入法的可视化皮肤配置工具，支持实时预览、配色与布局调整，以及 YAML 配置导入导出。',
    tags: ['Tauri 2', 'React 19', 'JavaScript', 'Windows'],
    github: 'https://github.com/Murchey/weasel-skin-studio',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
  },
  {
    name: 'AiChat 角色卡社区',
    repo: 'AiChatCharacterCommunity',
    owner: 'Murchey',
    description: 'AiChat 配套的角色卡仓库，提供角色包模板、制作规范和导入说明。',
    tags: ['Python', 'AI', '角色卡', 'AiChat'],
    github: 'https://github.com/Murchey/AiChatCharacterCommunity',
    language: 'Python',
    stars: 0,
    forks: 0,
  },
  {
    name: 'Questra',
    repo: 'Questra',
    owner: 'Dark2932',
    collaboration: true,
    description: '轻量、可自托管的问卷与答题系统，支持题库管理、自动判分考试和答卷导出。',
    tags: ['Node.js', 'JavaScript', 'SQLite'],
    github: 'https://github.com/Dark2932/Questra',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
  },
  {
    name: '文途智行（Web端）',
    repo: 'hpu-guider-agent',
    owner: 'murchey',
    description: '使用 Vue 3 和 ElementPlus 构建的导游智能体前端页面。',
    tags: ['Vue 3', 'ElementPlus', 'TypeScript'],
    github: 'https://github.com/Murchey/hpu-guider-agent',
    language: 'Vue',
    stars: 0,
    forks: 0,
  },
  {
    name: '文途智行（移动端）',
    repo: 'hpu-guider-agent-mobile',
    owner: 'murchey',
    description: '一个导游智能体移动端应用。',
    tags: ['Vue 3'],
    github: 'https://github.com/Murchey/hpu-guider-agent-mobile',
    language: 'Vue',
    stars: 0,
    forks: 0,
  },
  {
    name: '定制化处理 Excel 的 AI skill',
    repo: 'excel-master',
    owner: 'murchey',
    description: '定制化处理 Excel 的 AI skill。',
    tags: ['Markdown', 'Python'],
    github: 'https://github.com/Murchey/excel-master',
    language: 'Python',
    stars: 0,
    forks: 0,
  },
  {
    name: '仿原神抽卡姓名抽取器',
    repo: 'genshin-name-drawer',
    owner: 'murchey',
    description: '一个仿原神抽卡姓名抽取器，用于从姓名文档中随机提取姓名，符合课堂使用习惯。',
    tags: ['C#', 'Windows Forms', 'Windows API'],
    github: 'https://github.com/Murchey/genshin-name-drawer',
    language: 'C#',
    stars: 0,
    forks: 0,
  },
  {
    name: '账单对比程序',
    repo: 'Billing_Discrepancy_Comparison',
    owner: 'murchey',
    description: '一个账单对比程序，用于大量账单的差异报告生成。',
    tags: ['Java', 'Python', 'Spring', 'Swing'],
    github: 'https://github.com/Murchey/Billing_Discrepancy_Comparison',
    language: 'Java',
    stars: 0,
    forks: 0,
  },
  {
    name: 'Doc-Form-Master',
    repo: 'doc-form-master',
    owner: 'murchey',
    description: '一个论文格式修改规范工具包，帮你规范实验报告的格式。',
    tags: ['Python', 'Skill', 'Agent'],
    github: 'https://github.com/Murchey/doc-form-master',
    language: 'Python',
    stars: 0,
    forks: 0,
  },
])

const loading = ref(true)
const error = ref<string | null>(null)

async function loadGitHubData() {
  loading.value = true
  error.value = null
  try {
    const repoData = await fetchMultipleRepos(
      repos.value.map((item) => ({ owner: item.owner, repo: item.repo }))
    )
    repos.value = repos.value.map((item) => {
      const data: GitHubRepo | undefined = repoData.get(item.repo)
      if (!data) return item
      return {
        ...item,
        stars: data.stargazers_count,
        forks: data.forks_count,
        language: data.language || item.language,
      }
    })
  } catch (e) {
    error.value = '加载 GitHub 数据失败'
    console.error('Failed to load GitHub data:', e)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadGitHubData()
})
</script>

<template>
  <div>
    <section class="border-b border-border bg-surface-secondary/40">
      <div class="container-page py-12 md:py-16">
        <p class="eyebrow">Projects</p>
        <h1 class="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">项目</h1>
        <p class="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
          从完整应用到长期维护的开源仓库，每个项目都有文档与发布入口。
        </p>
      </div>
    </section>

    <div class="container-page space-y-16 py-10 md:py-14">
      <section>
        <div class="mb-5 flex items-end justify-between gap-4">
          <div>
            <p class="eyebrow">Featured</p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              成品项目
            </h2>
          </div>
          <span class="text-xs text-muted">共 {{ projects.length }} 个</span>
        </div>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
        </div>
      </section>

      <section>
        <div class="mb-5 flex items-end justify-between gap-4">
          <div>
            <p class="eyebrow">Open Source</p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              更多开源项目
            </h2>
          </div>
          <span v-if="loading" class="inline-flex items-center gap-1.5 text-xs text-muted">
            <Loader2 class="h-3.5 w-3.5 animate-spin" />
            正在加载 GitHub 数据
          </span>
          <button v-else-if="error" type="button" class="text-xs text-danger underline" @click="loadGitHubData">
            {{ error }}，点击重试
          </button>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
          <article
            v-for="repo in repos"
            :key="repo.github"
            class="card flex flex-col p-5 transition-colors hover:border-foreground/20"
          >
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="truncate text-[15px] font-semibold tracking-tight text-foreground">
                    {{ repo.name }}
                  </h3>
                  <span v-if="repo.collaboration" class="chip chip-accent">合作项目</span>
                </div>
                <p class="mt-1 flex items-center gap-2 text-xs text-muted">
                  <span
                    class="h-2 w-2 rounded-full"
                    :style="{ backgroundColor: getLanguageColor(repo.language) }"
                  />
                  {{ repo.language || '其他' }}
                  <template v-if="repo.collaboration">
                    <span class="text-muted/60">·</span>
                    {{ repo.owner }} / {{ repo.repo }}
                  </template>
                </p>
              </div>
              <a
                :href="repo.github"
                target="_blank"
                rel="noopener noreferrer"
                class="icon-btn h-8 w-8 shrink-0"
                :aria-label="`${repo.name} GitHub`"
              >
                <Github class="h-4 w-4" />
              </a>
            </div>

            <p class="mt-3 flex-1 text-sm leading-relaxed text-muted">{{ repo.description }}</p>

            <div class="mt-4 flex flex-wrap gap-1.5">
              <span v-for="tag in repo.tags" :key="tag" class="chip chip-outline">{{ tag }}</span>
            </div>

            <div class="mt-4 flex items-center gap-4 border-t border-separator pt-3 text-xs text-muted">
              <span class="flex items-center gap-1">
                <Star class="h-3.5 w-3.5" />
                <span v-if="loading" class="inline-block h-3 w-6 animate-pulse rounded bg-default" />
                <span v-else>{{ repo.stars }}</span>
              </span>
              <span class="flex items-center gap-1">
                <GitFork class="h-3.5 w-3.5" />
                <span v-if="loading" class="inline-block h-3 w-6 animate-pulse rounded bg-default" />
                <span v-else>{{ repo.forks }}</span>
              </span>
            </div>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>
