<script setup lang="ts">
import { computed } from 'vue';

import { typeTextParts } from '../type-links';

import DocLink from './DocLink.vue';

const props = defineProps<{
  text?: string | undefined;
  links?: Record<string, string> | undefined;
  /** @deprecated Use links. */
  typeLinks?: Record<string, string> | undefined;
}>();

const map = computed(() => props.links ?? props.typeLinks ?? {});
const parts = computed(() => typeTextParts(String(props.text ?? ''), map.value));
</script>

<template>
  <code>
    <template v-for="(part, index) in parts" :key="`${part.text}-${index}`">
      <DocLink v-if="part.href" :href="part.href">{{ part.text }}</DocLink>
      <template v-else>{{ part.text }}</template>
    </template>
  </code>
</template>
