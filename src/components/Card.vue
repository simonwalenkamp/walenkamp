<script setup lang="ts">
import { computed } from "vue"

const props = withDefaults(
  defineProps<{
    title: string
    role?: string
    date?: string
    description: string
    stack: string
    accent?: "indigo" | "yellow"
  }>(),
  { accent: "indigo" },
)

const stackList = computed(() =>
  props.stack
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
)

// Full literal class strings so Tailwind's content scanner keeps them.
const accents = {
  indigo: {
    container: "hover:border-indigo-500/40 hover:shadow-glow",
    title: "group-hover:text-indigo-300",
    role: "text-indigo-400",
    chip: "border-indigo-500/40 bg-indigo-500/10 text-indigo-300",
  },
  yellow: {
    container: "hover:border-yellow-500/40 hover:shadow-glow-amber",
    title: "group-hover:text-yellow-400",
    role: "text-yellow-500",
    chip: "border-yellow-500/40 bg-yellow-500/10 text-yellow-300",
  },
} as const

const accent = computed(() => accents[props.accent])
</script>

<template>
  <div
    class="group rounded-xl border border-white/10 bg-stone-900/60 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1"
    :class="accent.container">
    <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h3 class="text-xl font-semibold text-stone-100 transition-colors duration-300 lg:text-2xl" :class="accent.title">
          {{ title }}
        </h3>
        <p v-if="role" class="mt-0.5 font-mono text-sm" :class="accent.role">{{ role }}</p>
      </div>
      <span v-if="date"
        class="shrink-0 self-start rounded-full border px-3 py-1 font-mono text-xs" :class="accent.chip">
        {{ date }}
      </span>
    </div>

    <p class="mt-4 text-base leading-relaxed text-stone-300 lg:text-lg">
      {{ description }}
    </p>

    <div class="mt-5 flex flex-wrap gap-2">
      <span v-for="tech in stackList" :key="tech"
        class="rounded-md border border-white/5 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-stone-400">
        {{ tech }}
      </span>
    </div>
  </div>
</template>
