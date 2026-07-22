<script setup lang="ts">
import Socials from "./components/Socials.vue"
import About from "./components/About.vue"
import Experience from "./components/Experience.vue"
import { useTemplateRef } from "vue"

const about = useTemplateRef("aboutRef")
const experience = useTemplateRef("experienceRef")
const socials = useTemplateRef("socialsRef")

const year = new Date().getFullYear()

function scrollTo(element: HTMLElement | null) {
  element?.scrollIntoView({ behavior: "smooth" })
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" })
}
</script>

<template>
  <div class="min-h-screen flex flex-col text-stone-200">
    <!-- Sticky, blurred navigation -->
    <header
      class="sticky top-0 z-50 border-b border-white/5 bg-stone-950/60 backdrop-blur-md supports-[backdrop-filter]:bg-stone-950/50">
      <div class="container max-w-screen-lg mx-auto flex items-center justify-between px-4 py-4">
        <a class="group flex items-center gap-1 font-mono text-sm font-semibold tracking-tight cursor-pointer"
          @click="scrollToTop">
          <span class="text-indigo-400 transition-colors group-hover:text-indigo-300">~/</span>
          <span class="text-stone-200 transition-colors group-hover:text-white">simon</span>
          <span class="ml-0.5 h-4 w-2 bg-yellow-500 animate-[blink_0.9s_step-end_infinite]"></span>
        </a>
        <nav>
          <ul class="flex items-center gap-5 sm:gap-7 font-mono text-sm">
            <li>
              <a class="relative cursor-pointer font-medium text-stone-300 transition-colors hover:text-indigo-400 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-indigo-500 after:transition-all hover:after:w-full"
                @click="scrollTo(about)">about</a>
            </li>
            <li>
              <a class="relative cursor-pointer font-medium text-stone-300 transition-colors hover:text-yellow-500 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-yellow-500 after:transition-all hover:after:w-full"
                @click="scrollTo(experience)">experience</a>
            </li>
            <li>
              <a class="relative cursor-pointer font-medium text-stone-300 transition-colors hover:text-indigo-400 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-indigo-500 after:transition-all hover:after:w-full"
                @click="scrollTo(socials)">contact</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <main class="flex-grow container max-w-screen-lg mx-auto w-full px-4 sm:px-6 py-10 sm:py-16">
      <!-- Hero: a terminal window -->
      <section class="pb-14 sm:pb-20">
        <div
          class="mx-auto max-w-3xl overflow-hidden rounded-xl border border-white/10 bg-stone-950/70 shadow-2xl shadow-black/50 backdrop-blur">
          <!-- window title bar -->
          <div class="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <span class="h-3 w-3 rounded-full bg-red-500/90"></span>
            <span class="h-3 w-3 rounded-full bg-yellow-500/90"></span>
            <span class="h-3 w-3 rounded-full bg-green-500/90"></span>
            <span class="ml-3 truncate font-mono text-xs text-stone-500">simon@portfolio: ~</span>
          </div>
          <!-- window body -->
          <div class="px-5 py-8 sm:px-9 sm:py-11 font-mono">
            <p class="text-sm text-stone-500"><span class="text-green-400">$</span> whoami</p>
            <h1
              class="mt-3 inline-block max-w-full animate-typing overflow-hidden whitespace-nowrap border-r-4 border-yellow-500 pr-1 text-base font-bold sm:text-2xl lg:text-[2.1rem]">
              <span class="text-yellow-500">user@desktop</span><span class="text-stone-500">:</span><span
                class="text-indigo-400">~</span><span class="text-stone-500">$</span> Simon Walenkamp
            </h1>
            <p class="mt-5 max-w-xl font-sans text-base leading-relaxed text-stone-400 sm:text-lg">
              Software Developer building solutions across industries — from news platforms and e-commerce
              personalization to the backend systems behind global brands.
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-3 font-sans">
              <button
                class="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:bg-indigo-400 hover:shadow-indigo-500/40"
                @click="scrollTo(experience)">
                View experience
              </button>
              <button
                class="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-stone-200 transition-all hover:-translate-y-0.5 hover:border-yellow-500/60 hover:text-yellow-500"
                @click="scrollTo(socials)">
                Get in touch
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- About -->
      <section ref="aboutRef" v-reveal class="scroll-mt-24 py-8 sm:py-12">
        <h2 class="mb-8 font-mono text-lg text-stone-400 sm:text-xl">
          <span class="text-green-400">$</span> cat <span class="text-indigo-400">about.md</span>
        </h2>
        <About />
      </section>

      <!-- Experience -->
      <section ref="experienceRef" v-reveal class="scroll-mt-24 py-8 sm:py-12">
        <h2 class="mb-10 font-mono text-lg text-stone-400 sm:text-xl">
          <span class="text-green-400">$</span> ./experience <span class="text-yellow-500">--list</span>
        </h2>
        <Experience />
      </section>

      <!-- Contact -->
      <section ref="socialsRef" v-reveal class="scroll-mt-24 py-8 sm:py-12">
        <h2 class="mb-8 font-mono text-lg text-stone-400 sm:text-xl">
          <span class="text-green-400">$</span> ./connect <span class="text-indigo-400">--social</span>
        </h2>
        <Socials />
      </section>
    </main>

    <footer class="border-t border-white/5 py-8">
      <div class="container max-w-screen-lg mx-auto px-4 text-center font-mono text-sm text-stone-500">
        <p>
          <span class="text-stone-600">&gt;</span> Made by Simon Walenkamp — {{ year }}
          <span class="text-indigo-400">&copy;</span>
        </p>
      </div>
    </footer>
  </div>
</template>
