<script setup lang="ts">
const footerColumns = [
  {
    title: 'O Allegro',
    links: ['O nas', 'Praca', 'Kontakt', 'Dla dziennikarzy', 'Allegro w liczbach', 'Inwestorzy']
  },
  {
    title: 'Pomoc i kontakt',
    links: ['Pomoc i kontakt', 'Jak kupować', 'Jak sprzedawać', 'Zwroty i reklamacje', 'Bezpieczeństwo', 'Regulamin']
  },
  {
    title: 'Usługi Allegro',
    links: ['Allegro Smart!', 'Allegro Biznes', 'Raty Allegro', 'Allegro Pay', 'Karta podarunkowa', 'Allegro Lokalnie']
  },
  {
    title: 'Współpraca',
    links: ['Program partnerski', 'Programy lojalnościowe', 'Allegro Ads', 'Dla deweloperów', 'API dla firm']
  }
]

const paymentIcons = ['Visa', 'Mastercard', 'BLIK', 'PayU', 'Przelewy24', 'Apple Pay', 'Google Pay']
</script>

<template>
  <footer class="bg-white border-t border-allegro-gray-200 mt-12">
    <!-- Newsletter banner -->
    <div class="bg-allegro-orange-light border-b border-allegro-gray-200">
      <div class="container-allegro py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-allegro-orange rounded-full flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          </div>
          <div>
            <p class="font-semibold">Odbieraj powiadomienia o najlepszych okazjach</p>
            <p class="text-sm text-allegro-gray-600">Zapisz się i oszczędzaj na zakupach</p>
          </div>
        </div>
        <div class="flex gap-2 w-full md:w-auto">
          <input type="email" placeholder="Twój adres e-mail"
                 class="flex-1 md:w-72 px-4 py-2 border-2 border-allegro-gray-200 rounded-allegro outline-none focus:border-allegro-orange">
          <button class="btn-primary">Zapisz się</button>
        </div>
      </div>
    </div>

    <!-- Main footer columns -->
    <div class="container-allegro py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
      <div v-for="col in footerColumns" :key="col.title">
        <h3 class="font-bold text-sm mb-4 text-allegro-dark">{{ col.title }}</h3>
        <ul class="space-y-2">
          <li v-for="link in col.links" :key="link">
            <a href="#" class="text-sm text-allegro-gray-600 hover:text-allegro-orange">{{ link }}</a>
          </li>
        </ul>
      </div>
    </div>

    <!-- Payments & apps -->
    <div class="border-t border-allegro-gray-200">
      <div class="container-allegro py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-sm text-allegro-gray-600 mr-2">Metody płatności:</span>
          <span v-for="p in paymentIcons" :key="p"
                class="px-2 py-1 bg-allegro-gray-100 rounded text-xs font-medium text-allegro-gray-700">
            {{ p }}
          </span>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-sm text-allegro-gray-600">Pobierz aplikację:</span>
          <button class="flex items-center gap-2 bg-black text-white px-3 py-2 rounded-allegro text-xs hover:bg-allegro-gray-800">
            <span></span>
            <div class="text-left leading-tight">
              <div class="text-[9px]">Pobierz z</div>
              <div class="font-semibold">App Store</div>
            </div>
          </button>
          <button class="flex items-center gap-2 bg-black text-white px-3 py-2 rounded-allegro text-xs hover:bg-allegro-gray-800">
            <span>▶</span>
            <div class="text-left leading-tight">
              <div class="text-[9px]">Pobierz z</div>
              <div class="font-semibold">Google Play</div>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Bottom -->
    <div class="bg-allegro-gray-100 border-t border-allegro-gray-200">
      <div class="container-allegro py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-allegro-gray-600">
        <div>© {{ new Date().getFullYear() }} Alledrogo</div>
        <div class="flex gap-4">
          <a href="#" class="hover:text-allegro-orange">Regulamin</a>
          <a href="#" class="hover:text-allegro-orange">Polityka prywatności</a>
          <a href="#" class="hover:text-allegro-orange">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
</template>
