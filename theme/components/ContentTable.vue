<script setup lang="ts">
import { computed } from 'vue';

import DocTable from './DocTable.vue';

const props = defineProps<{
  headers: string[];
  rows: string[][];
  typeLinks?: Record<string, string> | undefined;
}>();

const columns = computed(() =>
  props.headers.map((title, index) => ({
    key: `column-${index}`,
    title,
    kind: 'html' as const,
  })),
);

const tableRows = computed(() =>
  props.rows.map((cells) =>
    Object.fromEntries(cells.map((cell, index) => [`column-${index}`, cell])),
  ),
);
</script>

<template>
  <section class="content-table">
    <DocTable :columns="columns" :rows="tableRows" :type-links="typeLinks" />
  </section>
</template>

<style scoped>
.content-table {
  margin: var(--uilo-space-4) 0;
}
</style>
