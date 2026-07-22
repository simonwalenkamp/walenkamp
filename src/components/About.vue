<script setup lang="ts">
const skills = [
  "Scala",
  "C# / .NET",
  "TypeScript",
  "Vue",
  "React",
  "PostgreSQL",
  "Kubernetes",
  "AWS",
  "Docker",
  "Terraform",
]
</script>

<template>
  <div class="grid items-center gap-10 lg:grid-cols-5">
    <div class="lg:col-span-3">
      <p class="text-lg leading-relaxed text-stone-300 lg:text-xl">
        I'm a passionate <span class="font-semibold text-indigo-400">Software Developer</span> with six — soon
        seven — years of experience <span class="font-semibold text-yellow-500">building solutions</span> for
        multiple industries.
      </p>
      <p class="mt-5 text-lg leading-relaxed text-stone-400 lg:text-xl">
        I love tinkering with the tools I use and always try to <span class="font-semibold text-indigo-400">optimize</span>
        my workflow. I'll never tire of trying out new technologies and I'm always looking for something new to learn.
      </p>

      <div class="mt-8 flex flex-wrap gap-2.5">
        <span v-for="skill in skills" :key="skill"
          class="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-stone-300 transition-colors hover:border-indigo-500/50 hover:text-indigo-300">
          {{ skill }}
        </span>
      </div>
    </div>

    <div class="flex justify-center lg:col-span-2">
      <div class="group relative">
        <!-- soft accent glow behind the portrait -->
        <div
          class="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-indigo-500/30 via-transparent to-yellow-500/25 opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100">
        </div>
        <img src="../../public/simon.jpg" alt="Simon Walenkamp"
          class="relative w-56 max-w-full rounded-2xl border border-white/10 shadow-2xl shadow-black/50 transition-transform duration-500 group-hover:-translate-y-1 sm:w-64" />
      </div>
    </div>
  </div>
</template>
