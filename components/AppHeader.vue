<script setup lang="ts">
import { ref } from 'vue'
const searchQuery = ref('')
const activeCategory = ref(0)

const categories = [
  'Kobieta', 'Mężczyzna', 'Dziecko', 'Dom i Ogród',
  'Elektronika', 'Sport i Turystyka', 'Motoryzacja',
  'Kultura i Rozrywka', 'Zdrowie i Uroda', 'Allegro Lokalnie'
]

const popularSearches = [
  'iPhone 15', 'PlayStation 5', 'Lego', 'Buty Nike', 'Perfumy'
]
</script>

<template>
  <header class="bg-white shadow-header sticky top-0 z-50">
    <!-- Top thin bar — desktop only -->
    <div class="bg-allegro-gray-100 border-b border-allegro-gray-200 hidden md:block">
      <div class="container-allegro flex items-center justify-between h-8 text-xs">
        <div class="flex items-center gap-4 text-allegro-gray-700">
          <a href="#" class="hover:text-allegro-orange flex items-center gap-1">
            <span class="text-allegro-red">🔥</span> Strefa okazji
          </a>
          <a href="#" class="hover:text-allegro-orange">Raty 0%</a>
          <a href="#" class="hover:text-allegro-orange">Allegro Smart!</a>
          <a href="#" class="hover:text-allegro-orange">Prezenty</a>
          <a href="#" class="hover:text-allegro-orange">Charytatywni</a>
        </div>
        <div class="flex items-center gap-4 text-allegro-gray-700">
          <a href="#" class="hover:text-allegro-orange font-semibold">Sprzedawaj</a>
          <span class="text-allegro-gray-300">|</span>
          <a href="#" class="hover:text-allegro-orange">Moje Allegro</a>
          <span class="text-allegro-gray-300">|</span>
          <a href="#" class="hover:text-allegro-orange">Pomoc i kontakt</a>
        </div>
      </div>
    </div>

    <div class="md:hidden">
      <div class="container-allegro flex items-center justify-between py-2.5">
        <NuxtLink to="/" class="flex items-center gap-0.5">
          <span class="text-2xl font-extrabold text-allegro-orange tracking-tight">allegro</span>
          <span class="w-1.5 h-1.5 rounded-full bg-allegro-orange mt-3"></span>
        </NuxtLink>
        <div class="flex items-center gap-0.5">
          <button class="p-2 hover:bg-allegro-gray-100 rounded-allegro">
            <svg class="w-6 h-6 text-allegro-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </button>
          <button class="p-2 hover:bg-allegro-gray-100 rounded-allegro">
            <svg class="w-6 h-6 text-allegro-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
          </button>
          <button class="relative p-2 hover:bg-allegro-gray-100 rounded-allegro">
            <svg class="w-6 h-6 text-allegro-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            <span class="absolute top-1 right-1 bg-allegro-red text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </button>
        </div>
      </div>

      <div class="container-allegro pb-2.5">
        <div class="flex">
          <div class="flex-1 flex items-center border-2 border-allegro-gray-200 rounded-l-allegro bg-white focus-within:border-allegro-orange transition-colors">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="czego szukasz?"
              class="flex-1 px-3 py-2 outline-none text-sm bg-transparent min-w-0"
            >
            <button class="px-2 text-allegro-gray-500 hover:text-allegro-orange flex-shrink-0">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4 4m0 0l-4 4m4-4H10"/>
              </svg>
            </button>
          </div>
          <button class="btn-primary rounded-l-none rounded-r-allegro px-4 flex-shrink-0">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="hidden md:block">
      <div class="container-allegro">
        <div class="flex items-center gap-3 lg:gap-6 py-3">
          <!-- Logo -->
          <NuxtLink to="/" class="flex-shrink-0 flex items-center gap-0.5">
            <span class="text-3xl font-extrabold text-allegro-orange tracking-tight">allegro</span>
            <span class="w-2 h-2 rounded-full bg-allegro-orange mt-4"></span>
          </NuxtLink>

          <!-- Search -->
          <div class="flex-1 min-w-0">
            <div class="flex">
              <div class="flex-1 flex items-center border-2 border-allegro-gray-200 rounded-l-allegro bg-white focus-within:border-allegro-orange transition-colors min-w-0">
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="czego szukasz?"
                  class="flex-1 px-4 py-2.5 outline-none text-sm bg-transparent min-w-0"
                >
                <button class="px-2 text-allegro-gray-500 hover:text-allegro-orange flex-shrink-0">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4 4m0 0l-4 4m4-4H10"/>
                  </svg>
                </button>
              </div>
              <select class="hidden lg:block border-y-2 border-allegro-gray-200 bg-white px-3 text-sm outline-none focus:border-allegro-orange flex-shrink-0">
                <option>Wszystkie kategorie</option>
                <option>Elektronika</option>
                <option>Motoryzacja</option>
                <option>Dom i Ogród</option>
              </select>
              <button class="btn-primary rounded-l-none rounded-r-allegro px-4 lg:px-6 flex-shrink-0">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                <span class="hidden lg:inline ml-2">Szukaj</span>
              </button>
            </div>
            <div class="hidden xl:flex items-center gap-3 mt-2 text-xs text-allegro-gray-500">
              <span>Popularne:</span>
              <a v-for="item in popularSearches" :key="item" href="#"
                 class="hover:text-allegro-orange hover:underline">{{ item }}</a>
            </div>
          </div>

          <!-- Right icons -->
          <div class="flex items-center gap-0.5 lg:gap-1 flex-shrink-0">
            <button class="flex flex-col items-center p-2 hover:bg-allegro-gray-100 rounded-allegro transition-colors">
              <svg class="w-6 h-6 text-allegro-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
              <span class="text-[10px] mt-0.5">Ulubione</span>
            </button>
            <button class="flex flex-col items-center p-2 hover:bg-allegro-gray-100 rounded-allegro transition-colors">
              <svg class="w-6 h-6 text-allegro-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
              <span class="text-[10px] mt-0.5">Moje konto</span>
            </button>
            <button class="relative flex flex-col items-center p-2 hover:bg-allegro-gray-100 rounded-allegro transition-colors">
              <div class="relative">
                <svg class="w-6 h-6 text-allegro-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                <span class="absolute -top-1 -right-2 bg-allegro-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
              </div>
              <span class="text-[10px] mt-0.5">Koszyk</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <nav class="border-t border-allegro-gray-200 bg-white">
      <div class="container-allegro">
        <ul class="flex items-center gap-0.5 overflow-x-auto no-scrollbar h-10">
          <li v-for="(cat, idx) in categories" :key="cat">
            <button
              @click="activeCategory = idx"
              :class="[
                'px-3 h-10 text-sm font-medium whitespace-nowrap transition-colors border-b-2',
                activeCategory === idx
                  ? 'text-allegro-orange border-allegro-orange'
                  : 'text-allegro-gray-700 border-transparent hover:text-allegro-orange'
              ]"
            >
              {{ cat }}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>
