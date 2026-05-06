<script setup lang="ts">
defineProps<{
  title: string
  image: string
  link?: string
}>()
</script>

<template>
  <a :href="link || '#'" class="group flex flex-col items-center gap-2 p-3 bg-white rounded-allegro hover:shadow-card-hover transition-all">
    <div class="w-20 h-20 md:w-24 md:h-24 rounded-full bg-allegro-gray-50 overflow-hidden flex items-center justify-center group-hover:bg-allegro-orange-light transition-colors">
      <img :src="image" :alt="title" class="w-full h-full object-cover">
    </div>
    <span class="text-xs md:text-sm text-center font-medium text-allegro-dark group-hover:text-allegro-orange">
      {{ title }}
    </span>
  </a>
</template>
