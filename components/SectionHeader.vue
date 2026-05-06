<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  link?: string
  icon?: string
}>()
</script>

<template>
  <div class="flex items-end justify-between mb-4">
    <div>
      <h2 class="text-xl md:text-2xl font-bold text-allegro-dark flex items-center gap-2">
        <span v-if="icon">{{ icon }}</span>
        {{ title }}
      </h2>
      <p v-if="subtitle" class="text-sm text-allegro-gray-600 mt-1">{{ subtitle }}</p>
    </div>
    <a v-if="link" :href="link"
       class="text-sm font-semibold text-allegro-orange hover:text-allegro-orange-dark flex items-center gap-1 whitespace-nowrap">
      {{ link }}
      <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/>
      </svg>
    </a>
  </div>
</template>
