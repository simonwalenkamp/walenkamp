<script setup lang="ts">
import Arrow from "./Arrow.vue"
</script>

<template>
  <div class="flex flex-col items-center gap-8">
    <div class="relative flex items-center gap-4 sm:gap-6">
      <!-- hand-drawn doodle pointing at the links (kept from the original site) -->
      <Arrow
        class="pointer-events-none absolute -left-16 -top-10 hidden h-auto w-12 rotate-[135deg] fill-yellow-500/50 sm:block" />

      <a href="https://linkedin.com/in/simon-walenkamp-hansen-47261a15a" target="_blank" rel="noopener noreferrer"
        aria-label="LinkedIn"
        class="group flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-stone-300 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:text-indigo-400 hover:shadow-glow">
        <font-awesome-icon :icon="['fab', 'linkedin']" class="h-7 w-7" />
      </a>

      <a href="mailto:simonwalenkamp@hotmail.com" aria-label="Email"
        class="group flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-stone-300 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500/50 hover:text-yellow-500 hover:shadow-glow-amber">
        <font-awesome-icon :icon="['fas', 'square-envelope']" class="h-7 w-7" />
      </a>

      <a href="https://github.com/simonwalenkamp" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
        class="group flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-stone-300 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:text-indigo-400 hover:shadow-glow">
        <font-awesome-icon :icon="['fab', 'square-github']" class="h-7 w-7" />
      </a>
    </div>

    <p class="font-mono text-sm text-stone-500">
      <span class="text-green-400">&gt;</span> always happy to talk shop — reach out anytime
    </p>
  </div>
</template>
