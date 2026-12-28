<script setup lang="ts">
import { computed, type Component } from 'vue'
import {
  CalendarDays,
  MessageSquare,
  Wallet,
  ClipboardCheck,
  Keyboard,
  BookOpen,
  Box,
} from 'lucide-vue-next'

const props = withDefaults(defineProps<{ id: string; size?: 'sm' | 'md' | 'lg' }>(), {
  size: 'md',
})

const icons: Record<string, Component> = {
  'warpweft-scheduler': CalendarDays,
  aichat: MessageSquare,
  'inkqilin-ledger': Wallet,
  'qingluan-attendance': ClipboardCheck,
  'xime-gboardlike': Keyboard,
  vellum: BookOpen,
  endfieldime: Keyboard,
}

const icon = computed(() => icons[props.id] ?? Box)
const sizeClass = computed(
  () =>
    ({
      sm: 'h-3.5 w-3.5',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
    })[props.size]
)
</script>

<template>
  <component :is="icon" :class="sizeClass" />
</template>
