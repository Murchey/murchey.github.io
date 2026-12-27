<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Moon, Sun, Menu, X, Github } from 'lucide-vue-next'

const route = useRoute()
const mobileMenuOpen = ref(false)
const isDark = ref(false)

const navItems = [
  { name: '首页', path: '/' },
  { name: '文章', path: '/articles' },
  { name: '项目', path: '/projects' },
  { name: '关于', path: '/about' },
]

function isActive(path: string) {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}

function toggleDark() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

function closeMobile() {
  mobileMenuOpen.value = false
}

onMounted(() => {
  isDark.value = document.documentElement.classList.contains('dark')
})

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
  }
)

onUnmounted(() => {
  mobileMenuOpen.value = false
})
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
    <div class="container-page flex h-14 items-center justify-between">
      <router-link to="/" class="group inline-flex items-baseline gap-1.5" @click="closeMobile">
        <span class="text-[17px] font-bold tracking-tight text-foreground">Murchey</span>
        <span class="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-200 group-hover:scale-125" />
      </router-link>

      <nav class="hidden items-center gap-1 md:flex" aria-label="主导航">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors"
          :class="
            isActive(item.path)
              ? 'bg-default text-foreground'
              : 'text-muted hover:bg-default/60 hover:text-foreground'
          "
        >
          {{ item.name }}
        </router-link>
      </nav>

      <div class="flex items-center gap-0.5">
        <a
          href="https://github.com/murchey"
          target="_blank"
          rel="noopener noreferrer"
          class="icon-btn"
          aria-label="GitHub"
        >
          <Github class="h-4 w-4" />
        </a>

        <button class="icon-btn" type="button" aria-label="切换深色模式" @click="toggleDark">
          <Sun v-if="isDark" class="h-4 w-4" />
          <Moon v-else class="h-4 w-4" />
        </button>

        <button
          class="icon-btn md:hidden"
          type="button"
          aria-label="打开导航菜单"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <X v-if="mobileMenuOpen" class="h-4 w-4" />
          <Menu v-else class="h-4 w-4" />
        </button>
      </div>
    </div>

    <transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="max-h-0 opacity-0"
      enter-to-class="max-h-64 opacity-100"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="max-h-64 opacity-100"
      leave-to-class="max-h-0 opacity-0"
    >
      <div v-if="mobileMenuOpen" class="overflow-hidden border-t border-border bg-background md:hidden">
        <nav class="container-page flex flex-col gap-1 py-3" aria-label="移动端导航">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="rounded-md px-3 py-2 text-sm font-medium transition-colors"
            :class="
              isActive(item.path)
                ? 'bg-default text-foreground'
                : 'text-muted hover:bg-default/60 hover:text-foreground'
            "
            @click="closeMobile"
          >
            {{ item.name }}
          </router-link>
        </nav>
      </div>
    </transition>
  </header>
</template>
