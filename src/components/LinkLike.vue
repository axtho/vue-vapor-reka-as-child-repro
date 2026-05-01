<script setup lang="ts">
defineProps<{
  href: string
}>()
</script>

<template>
  <a :href="href" data-link-like>
    <slot />
  </a>
</template>
