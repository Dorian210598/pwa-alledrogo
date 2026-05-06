
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
defineProps<{ products: any[] }>()

// Countdown timer
const now = ref(new Date())
const endOfDay = computed(() => {
  const d = new Date()
  d.setHours(23, 59, 59, 999)
  return d
})

const timeLeft = computed(() => {
  const diff = Math.max(0, endOfDay.value.getTime() - now.value.getTime())
  const hours = Math.floor(diff / 1000 / 60 / 60)
  const minutes = Math.floor((diff / 1000 / 60) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return {
    h: String(hours).padStart(2, '0'),
    m: String(minutes).padStart(2, '0'),
    s: String(seconds).padStart(2, '0')
  }
})

let timer: ReturnType<typeof setInterval>
onMounted(() => {
  timer = setInterval(() => { now.value = new Date() }, 1000)
})
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section class="bg-gradient-to-r from-allegro-red to-orange-500 rounded-allegro p-5 md:p-6">
    <div class="flex flex-col md:flex-row md:items-center justify-between mb-5 gap-3">
      <div>
        <h2 class="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2">
          🔥 Oferty dnia
        </h2>
        <p class="text-white/90 text-sm mt-1">Najlepsze okazje — tylko dziś!</p>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-white text-sm font-semibold">Kończy się za:</span>
        <div class="flex gap-1.5">
          <div v-for="(val, key) in timeLeft" :key="key"
               class="bg-white/95 rounded-allegro px-3 py-2 min-w-[48px] text-center">
            <div class="text-xl font-extrabold text-allegro-red leading-none">{{ val }}</div>
            <div class="text-[10px] text-allegro-gray-500 uppercase mt-0.5">
              {{ key === 'h' ? 'godz' : key === 'm' ? 'min' : 'sek' }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </section>
</template>
