<script setup lang="ts" vapor>
import Button from './components/Button.vue'
import LinkLike from './components/LinkLike.vue'
</script>

<template>
  <main>
    <h1>Vapor as-child repro</h1>

    <Button as-child class="primary">
      <LinkLike href="/target">
        Open target
      </LinkLike>
    </Button>
  </main>
</template>
