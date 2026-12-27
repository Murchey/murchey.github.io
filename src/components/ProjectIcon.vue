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

const props = defineProps<{ id: string }>()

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
</script>

<template>
  <component :is="icon" class="h-5 w-5" />
</template>
