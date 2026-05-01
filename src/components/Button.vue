<script setup lang="ts">
import { Primitive } from 'reka-ui'

interface Props {
  as?: string
  asChild?: boolean
  class?: string
}

withDefaults(defineProps<Props>(), {
  as: 'button',
})
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="['button', $props.class]">
    <slot />
  </Primitive>
</template>
