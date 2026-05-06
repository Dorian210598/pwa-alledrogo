<script setup lang="ts">
interface Product {
  id: number | string
  title: string
  price: number
  oldPrice?: number
  image: string
  smart?: boolean
  freeDelivery?: boolean
  rating?: number
  reviews?: number
  soldCount?: number
  badge?: string
  installments?: number
}

defineProps<{ product: Product }>()

const formatPrice = (price: number) => {
  return price.toFixed(2).replace('.', ',') + ' zł'
}
</script>

<template>
  <article class="bg-white rounded-allegro border border-transparent hover:border-allegro-gray-200 hover:shadow-card-hover transition-all duration-200 overflow-hidden group cursor-pointer">
    <!-- Image -->
    <div class="relative aspect-square bg-allegro-gray-50 overflow-hidden">
      <img
        :src="product.image"
        :alt="product.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      >
      <!-- Badges overlay -->
      <div class="absolute top-2 left-2 flex flex-col gap-1">
        <span v-if="product.badge" class="chip-deal">{{ product.badge }}</span>
      </div>
      <!-- Favorite button -->
      <button class="absolute top-2 right-2 w-8 h-8 bg-white rounded-full shadow-card flex items-center justify-center hover:bg-allegro-orange-light transition-colors">
        <svg class="w-4 h-4 text-allegro-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
      </button>
    </div>

    <!-- Content -->
    <div class="p-3 flex flex-col gap-1.5">
      <!-- Price -->
      <div class="flex items-baseline gap-2 flex-wrap">
        <span class="price">{{ formatPrice(product.price) }}</span>
        <span v-if="product.oldPrice" class="price-old">{{ formatPrice(product.oldPrice) }}</span>
      </div>

      <!-- Installments -->
      <div v-if="product.installments" class="text-xs text-allegro-gray-600">
        lub {{ product.installments }} x {{ formatPrice(product.price / product.installments) }} z Rat Zero
      </div>

      <!-- Title -->
      <h3 class="text-sm text-allegro-dark line-clamp-2 min-h-[2.5rem] group-hover:text-allegro-orange transition-colors">
        {{ product.title }}
      </h3>

      <!-- Rating -->
      <div v-if="product.rating" class="flex items-center gap-1 text-xs">
        <div class="flex items-center">
          <svg v-for="i in 5" :key="i"
               :class="i <= Math.round(product.rating) ? 'text-allegro-yellow' : 'text-allegro-gray-200'"
               class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        </div>
        <span class="text-allegro-gray-600">({{ product.reviews }})</span>
      </div>

      <!-- Labels row -->
      <div class="flex items-center gap-2 flex-wrap mt-1">
        <span v-if="product.smart" class="chip-smart">
          smart<span class="text-yellow-300">!</span>
        </span>
        <span v-if="product.freeDelivery" class="text-xs text-allegro-green font-medium">
          darmowa dostawa
        </span>
      </div>

      <!-- Sold count -->
      <div v-if="product.soldCount" class="text-xs text-allegro-gray-500">
        {{ product.soldCount }} os. kupiło
      </div>
    </div>
  </article>
</template>
