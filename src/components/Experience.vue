<script setup lang="ts">
import Card from "./Card.vue"

type Accent = "indigo" | "yellow"

interface Job {
  company: string
  role?: string
  date?: string
  description: string
  stack: string
}

const jobs: Job[] = [
  {
    company: "the LEGO Group",
    role: "Backend Engineer",
    date: "Present",
    description: "Currently working as a backend engineer on the systems behind the LEGO Group.",
    stack: "Scala, Cats Effect, PostgreSQL, K8s, AWS, Terraform",
  },
  {
    company: "Relewise",
    description:
      "Delivered product recommendations and a personalized search experience for e-commerce stores — mostly by building SDKs and integrations, but also by developing a platform to visualize individual performance in a back-office tool.",
    stack: "C# .NET, Vue.js, MySQL, JavaScript/TypeScript",
  },
  {
    company: "KvalitetsIT",
    role: "DevOps Engineer",
    date: "2022/10 – 2023/08",
    description:
      "Developed, maintained, and hosted internal solutions for the Danish medical sector, primarily on a project called “Aftale Portalen”.",
    stack: "Kubernetes, Argo, Docker, Java, React.js, MariaDB",
  },
  {
    company: "JP Medier",
    role: "Software Engineer — Watch Medier",
    date: "2019/01 – 2022/10",
    description:
      "Built and maintained news sites for Watch Medier with a focus on supporting multiple sites and their unique configurations from shared code bases.",
    stack: "Scala, Next.js, PostgreSQL, AWS (ECS), Docker",
  },
  {
    company: "JP/Politikens Hus",
    role: "Software Engineer",
    date: "2019/01 – 2022/10",
    description:
      "Built the foundation for their subscription platform with a focus on the administration API and an internal site used by their customer service.",
    stack: "C# .NET, React.js, PostgreSQL, AWS (ECS), Docker",
  },
  {
    company: "JP Medier",
    role: "Native App Team — Intern",
    date: "2018/08 – 2018/12",
    description: "Developed and maintained news apps for Android and iOS.",
    stack: "Swift, Objective-C (iOS), Kotlin, Java (Android)",
  },
]

const accentFor = (i: number): Accent => (i % 2 === 0 ? "indigo" : "yellow")
</script>

<template>
  <div class="relative flex flex-col gap-8 sm:gap-10">
    <!-- timeline rail -->
    <div
      class="pointer-events-none absolute bottom-2 top-2 left-4 w-px bg-gradient-to-b from-indigo-500/50 via-white/10 to-yellow-500/50 lg:left-1/2 lg:-translate-x-1/2">
    </div>

    <div v-for="(job, i) in jobs" :key="job.company + i" v-reveal="i * 80"
      class="relative pl-12 lg:grid lg:grid-cols-2 lg:gap-x-16 lg:pl-0">
      <!-- node -->
      <span class="absolute top-6 left-4 h-3.5 w-3.5 -translate-x-1/2 rounded-full ring-4 ring-stone-950 lg:left-1/2"
        :class="accentFor(i) === 'indigo'
          ? 'bg-indigo-500 shadow-[0_0_12px_2px_rgba(99,102,241,0.6)]'
          : 'bg-yellow-500 shadow-[0_0_12px_2px_rgba(234,179,8,0.6)]'">
      </span>

      <!-- card, alternating sides on large screens -->
      <div :class="i % 2 === 0 ? 'lg:col-start-1' : 'lg:col-start-2'">
        <Card :title="job.company" :role="job.role" :date="job.date" :description="job.description" :stack="job.stack"
          :accent="accentFor(i)" />
      </div>
    </div>
  </div>
</template>
