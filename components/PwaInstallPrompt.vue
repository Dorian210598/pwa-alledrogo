<script setup lang="ts">
import { ref } from 'vue'
import { usePWA } from '#pwa'

const pwa = usePWA()
const dismissed = ref(false)

const handleInstall = async () => {
  if (pwa?.install) await pwa.install()
}
</script>

<template>
  <Transition
    enter-active-class="transition-all duration-300"
    enter-from-class="opacity-0 translate-y-8"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition-all duration-300"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 translate-y-8"
  >
    <div
      v-if="pwa?.showInstallPrompt && !dismissed"
      class="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50 bg-white rounded-allegro shadow-card-hover border border-allegro-gray-200 overflow-hidden"
    >
      <div class="p-4 flex items-start gap-3">
        <div class="w-12 h-12 bg-allegro-orange rounded-allegro flex items-center justify-center flex-shrink-0">
          <span class="text-white font-extrabold text-lg">a!</span>
        </div>
        <div class="flex-1">
          <h3 class="font-bold text-allegro-dark">Zainstaluj aplikację Allegro</h3>
          <p class="text-sm text-allegro-gray-600 mt-1">Szybszy dostęp i zakupy offline na Twoim urządzeniu.</p>
          <div class="flex gap-2 mt-3">
            <button @click="handleInstall" class="btn-primary text-sm py-1.5 px-4">Zainstaluj</button>
            <button @click="dismissed = true" class="btn-secondary text-sm py-1.5 px-4">Może później</button>
          </div>
        </div>
        <button @click="dismissed = true" class="text-allegro-gray-400 hover:text-allegro-gray-700">
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
    </div>
  </Transition>
</template>
