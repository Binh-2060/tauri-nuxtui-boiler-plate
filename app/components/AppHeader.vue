<script lang="ts" setup></script>

<template>
  <header
    class="sticky top-0 z-50 flex h-16 items-center gap-2 bg-primary px-4 text-inverted shadow-md"
  >
    <UButton icon="i-lucide-menu" aria-label="Menu" />
    <span class="text-lg font-semibold">{{ useAppConfig().appName }}</span>
  </header>
</template>
