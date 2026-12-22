<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import { plainText } from '../format';

import DocTable from './DocTable.vue';

const props = defineProps<{
  values: {
    name: string;
    type: string;
    value: string;
    description: string;
    descriptionEn?: string;
  }[];
  typeLinks?: Record<string, string> | undefined;
}>();

const { lang } = useData();
const isEn = computed(() => lang.value.startsWith('en'));
const labels = computed(() =>
  isEn.value
    ? { variable: 'Variable', type: 'Type', value: 'Value', description: 'Description' }
    : { variable: '变量', type: '类型', value: '值', description: '说明' },
);
const descriptionOf = (item: { description: string; descriptionEn?: string }): string =>
  (isEn.value ? item.descriptionEn || '' : item.description) || '—';

const columns = computed(() => [
  { key: 'name', title: labels.value.variable, kind: 'code' as const },
  { key: 'type', title: labels.value.type, kind: 'type' as const },
  { key: 'value', title: labels.value.value, kind: 'value' as const },
  { key: 'description', title: labels.value.description, kind: 'text' as const },
]);

const rows = computed(() =>
  props.values.map((item) => ({
    name: item.name,
    type: item.type,
    value: item.value,
    description: plainText(descriptionOf(item)),
  })),
);
</script>

<template>
  <section class="api value-api">
    <DocTable :columns="columns" :rows="rows" :type-links="typeLinks" />
  </section>
</template>

<style scoped>
.value-api {
  margin-top: var(--uilo-space-3);
}
</style>
