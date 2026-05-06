<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const activeSlide = ref(0)
const slides = [
  {
    title: 'Allegro Smart! - darmowe dostawy',
    subtitle: 'Już od 49 zł miesięcznie',
    cta: 'Dołącz do Smart!',
    bg: 'from-allegro-orange to-allegro-orange-dark',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=400&fit=crop'
  },
  {
    title: 'Wielka wyprzedaż do -70%',
    subtitle: 'Tylko do końca tygodnia!',
    cta: 'Sprawdź okazje',
    bg: 'from-allegro-red to-orange-600',
    image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&h=400&fit=crop'
  },
  {
    title: 'Nowości w elektronice',
    subtitle: 'Najnowsze smartfony, laptopy, TV',
    cta: 'Odkryj nowości',
    bg: 'from-blue-600 to-blue-800',
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&h=400&fit=crop'
  }
]

const sideBanners = [
  {
    title: 'Raty 0%',
    subtitle: 'Do 36 rat bez żadnych kosztów',
    bg: 'bg-allegro-yellow',
    text: 'text-allegro-dark'
  },
  {
    title: 'Allegro Pay',
    subtitle: 'Kup teraz, zapłać później',
    bg: 'bg-allegro-green',
    text: 'text-white'
  }
]

let interval: ReturnType<typeof setInterval>
onMounted(() => {
  interval = setInterval(() => {
    activeSlide.value = (activeSlide.value + 1) % slides.length
  }, 5000)
})
onUnmounted(() => clearInterval(interval))
</script>

<template>
  <section class="grid grid-cols-1 lg:grid-cols-4 gap-3">
    <!-- Main slider -->
    <div class="lg:col-span-3 relative h-64 md:h-80 lg:h-96 rounded-allegro overflow-hidden">
      <div
        v-for="(slide, idx) in slides" :key="idx"
        :class="[
          'absolute inset-0 bg-gradient-to-r transition-opacity duration-700 flex items-center',
          slide.bg,
          activeSlide === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'
        ]"
      >
        <div class="flex-1 p-6 md:p-10 text-white z-10">
          <h2 class="text-2xl md:text-4xl font-extrabold mb-2 drop-shadow-lg">{{ slide.title }}</h2>
          <p class="text-lg md:text-xl mb-6 opacity-95">{{ slide.subtitle }}</p>
          <button class="bg-white text-allegro-orange hover:bg-allegro-gray-100 font-bold px-6 py-3 rounded-allegro transition-colors">
            {{ slide.cta }}
          </button>
        </div>
        <div class="hidden md:block flex-1 h-full relative">
          <div class="absolute inset-0 bg-gradient-to-l from-transparent to-black/20"></div>
          <img :src="slide.image" :alt="slide.title" class="w-full h-full object-cover mix-blend-overlay opacity-80">
        </div>
      </div>

      <!-- Dots -->
      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        <button
          v-for="(_, idx) in slides" :key="idx"
          @click="activeSlide = idx"
          :class="[
            'h-2 rounded-full transition-all',
            activeSlide === idx ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/75'
          ]"
        />
      </div>
    </div>

    <!-- Side banners -->
    <div class="grid grid-cols-2 lg:grid-cols-1 gap-3">
      <div
        v-for="banner in sideBanners" :key="banner.title"
        :class="['rounded-allegro p-5 flex flex-col justify-between min-h-[120px] lg:h-auto cursor-pointer hover:scale-[1.02] transition-transform', banner.bg, banner.text]"
      >
        <div>
          <h3 class="text-xl lg:text-2xl font-extrabold">{{ banner.title }}</h3>
          <p class="text-sm mt-1 opacity-90">{{ banner.subtitle }}</p>
        </div>
        <span class="text-sm font-semibold mt-3 flex items-center gap-1">
          Dowiedz się więcej
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/>
          </svg>
        </span>
      </div>
    </div>
  </section>
</template>
