<script setup lang="ts">

const dealsOfTheDay = [
  {
    id: 1,
    title: 'Dyplom uczelni wyższej',
    price: 3799.00, oldPrice: 4299.00,
    image: 'https://images.unsplash.com/photo-1627556704302-624286467c65?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 5, reviews: 342, soldCount: 1283, badge: '-12%', installments: 24
  },
  {
    id: 2,
    title: 'Słuchawki bezprzewodowe Sony WH-1000XM5 ANC Bluetooth',
    price: 1299.00, oldPrice: 1599.00,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 5, reviews: 891, soldCount: 542, badge: '-19%', installments: 12
  },
  {
    id: 3,
    title: 'Konsola PlayStation 5 Slim + dodatkowy pad DualSense',
    price: 2499.00, oldPrice: 2899.00,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 5, reviews: 1204, soldCount: 3421, badge: 'HIT', installments: 24
  },
  {
    id: 4,
    title: 'Robot sprzątający iRobot Roomba j7+ z odkurzaczem',
    price: 2199.00, oldPrice: 2799.00,
    image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 4, reviews: 178, soldCount: 89, badge: '-21%', installments: 18
  },
  {
    id: 5,
    title: 'Laptop Lenovo IdeaPad 5 15.6" Ryzen 7 16GB 512GB Win11',
    price: 2899.00, oldPrice: 3499.00,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 4, reviews: 456, soldCount: 234, badge: '-17%', installments: 36
  }
]

const recommendedProducts = [
  {
    id: 10, title: 'Buty sportowe Nike Air Max 90 męskie białe rozmiar 42',
    price: 449.00, oldPrice: 599.00,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 5, reviews: 234, soldCount: 892
  },
  {
    id: 11, title: 'Ekspres do kawy DeLonghi Magnifica Evo ciśnieniowy',
    price: 1999.00,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 5, reviews: 567, installments: 24
  },
  {
    id: 12, title: 'Rower górski Kross Level 2.0 27.5" czarny matowy',
    price: 2499.00, oldPrice: 2899.00,
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=400&h=400&fit=crop',
    smart: false, freeDelivery: true, rating: 4, reviews: 89, soldCount: 123
  },
  {
    id: 13, title: 'Telewizor Samsung QLED 55" 4K UHD Smart TV 2024',
    price: 3499.00, oldPrice: 4299.00,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 5, reviews: 432, installments: 36
  },
  {
    id: 14, title: 'Kurtka zimowa damska pikowana z kapturem czarna M',
    price: 249.00, oldPrice: 399.00,
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 4, reviews: 156, soldCount: 342, badge: '-38%'
  },
  {
    id: 15, title: 'Zestaw klocków LEGO Technic Ferrari Daytona SP3',
    price: 1899.00,
    image: 'https://images.unsplash.com/photo-1558877385-81a1c7e67d72?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 5, reviews: 78, installments: 12
  },
  {
    id: 16, title: 'Smartwatch Garmin Venu 3 GPS AMOLED czarny',
    price: 1699.00, oldPrice: 1999.00,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 5, reviews: 234, soldCount: 189
  },
  {
    id: 17, title: 'Odkurzacz bezprzewodowy Dyson V15 Detect Absolute',
    price: 2799.00, oldPrice: 3299.00,
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=400&fit=crop',
    smart: true, freeDelivery: true, rating: 5, reviews: 512, badge: '-15%'
  }
]

const categories = [
  { title: 'Moda', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&h=200&fit=crop' },
  { title: 'Elektronika', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200&h=200&fit=crop' },
  { title: 'Dom i Ogród', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop' },
  { title: 'Dziecko', image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=200&h=200&fit=crop' },
  { title: 'Sport', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=200&h=200&fit=crop' },
  { title: 'Motoryzacja', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=200&h=200&fit=crop' },
  { title: 'Uroda', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop' },
  { title: 'Zdrowie', image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=200&h=200&fit=crop' },
  { title: 'Kultura', image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=200&h=200&fit=crop' },
  { title: 'Supermarket', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=200&fit=crop' },
  { title: 'Zwierzęta', image: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=200&h=200&fit=crop' },
  { title: 'Firma', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=200&h=200&fit=crop' }
]

const smallBanners = [
  { title: 'Elektronika', subtitle: 'do -40%', gradient: 'from-blue-600 to-blue-800', emoji: '📱' },
  { title: 'Moda', subtitle: 'nowa kolekcja', gradient: 'from-pink-500 to-rose-600', emoji: '👗' },
  { title: 'Dom i Ogród', subtitle: 'wiosenne porządki', gradient: 'from-emerald-500 to-green-700', emoji: '🌿' },
  { title: 'Dziecko', subtitle: 'zabawki i akcesoria', gradient: 'from-amber-400 to-orange-500', emoji: '🧸' }
]
</script>

<template>
  <div class="container-allegro py-5 space-y-8 fade-up">
    <!-- Hero banner -->
    <HeroBanner />

    <!-- Categories grid -->
    <section>
      <SectionHeader title="Przeglądaj kategorie" subtitle="Odkryj miliony ofert w dziesiątkach kategorii" />
      <div class="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
        <CategoryTile v-for="cat in categories" :key="cat.title" :title="cat.title" :image="cat.image" />
      </div>
    </section>

    <DealsOfTheDay :products="dealsOfTheDay" />

    <section class="grid grid-cols-2 md:grid-cols-4 gap-3">
      <div v-for="b in smallBanners" :key="b.title"
           :class="['rounded-allegro p-5 h-36 bg-gradient-to-br flex flex-col justify-between cursor-pointer hover:scale-[1.02] transition-transform text-white', b.gradient]">
        <div class="text-4xl">{{ b.emoji }}</div>
        <div>
          <div class="text-lg font-extrabold">{{ b.title }}</div>
          <div class="text-sm opacity-90">{{ b.subtitle }}</div>
        </div>
      </div>
    </section>

    <section>
      <SectionHeader
        title="Polecane dla Ciebie"
        subtitle="Wybrane na podstawie Twoich zainteresowań"
        link="Zobacz wszystkie"
        icon="✨"
      />
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        <ProductCard v-for="product in recommendedProducts.slice(0, 5)" :key="product.id" :product="product" />
      </div>
    </section>

    <section class="bg-gradient-to-r from-allegro-orange to-allegro-orange-dark rounded-allegro overflow-hidden relative">
      <div class="p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="text-white flex-1">
          <div class="inline-block bg-white/20 backdrop-blur px-2 py-0.5 rounded text-xs font-bold mb-2">
            Tylko dla Smart!
          </div>
          <h2 class="text-2xl md:text-4xl font-extrabold mb-2">Darmowe dostawy przez cały rok</h2>
          <p class="text-white/90 mb-4 max-w-xl">
            Z Allegro Smart! nie płacisz za dostawę zamówień powyżej 45 zł. Dodatkowo darmowe zwroty do 30 dni.
          </p>
          <button class="bg-white text-allegro-orange hover:bg-allegro-gray-100 font-bold px-6 py-3 rounded-allegro">
            Wypróbuj Smart! za darmo
          </button>
        </div>
        <div class="hidden md:flex items-center justify-center w-48 h-48 rounded-full bg-white/10 backdrop-blur">
          <div class="text-white text-center">
            <div class="text-6xl font-extrabold">smart!</div>
            <div class="text-sm mt-1">30 dni za darmo</div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <SectionHeader
        title="Inspiracje zakupowe"
        subtitle="Popularne produkty w tym tygodniu"
        link="Zobacz wszystkie"
        icon="💡"
      />
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        <ProductCard v-for="product in recommendedProducts.slice(2, 8)" :key="'b'+product.id" :product="product" />
      </div>
    </section>

    <section class="bg-white rounded-allegro p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 bg-allegro-orange-light rounded-full flex items-center justify-center">
          <span class="text-2xl">🚚</span>
        </div>
        <div>
          <div class="font-bold text-sm">Szybka dostawa</div>
          <div class="text-xs text-allegro-gray-600">Nawet w 24h</div>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 bg-allegro-orange-light rounded-full flex items-center justify-center">
          <span class="text-2xl">🔒</span>
        </div>
        <div>
          <div class="font-bold text-sm">Bezpieczne zakupy</div>
          <div class="text-xs text-allegro-gray-600">Program ochrony kupujących</div>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 bg-allegro-orange-light rounded-full flex items-center justify-center">
          <span class="text-2xl">↩️</span>
        </div>
        <div>
          <div class="font-bold text-sm">Darmowe zwroty</div>
          <div class="text-xs text-allegro-gray-600">Do 30 dni</div>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <div class="w-12 h-12 bg-allegro-orange-light rounded-full flex items-center justify-center">
          <span class="text-2xl">💳</span>
        </div>
        <div>
          <div class="font-bold text-sm">Raty 0%</div>
          <div class="text-xs text-allegro-gray-600">Do 36 rat bez kosztów</div>
        </div>
      </div>
    </section>
  </div>
</template>
