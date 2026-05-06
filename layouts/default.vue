<template>
  <div class="min-h-screen flex flex-col bg-allegro-gray-50">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <PwaInstallPrompt />
  </div>
</template>
