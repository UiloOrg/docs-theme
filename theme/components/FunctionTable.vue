<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import { plainText } from '../format';

import DocTable from './DocTable.vue';
import TypeText from './TypeText.vue';

const props = defineProps<{
  params: {
    name: string;
    type: string;
    required: boolean;
    default: string;
    description: string;
    descriptionEn?: string;
  }[];
  returns: { type: string; description: string; descriptionEn?: string };
  typeLinks?: Record<string, string> | undefined;
}>();

const { lang } = useData();
const isEn = computed(() => lang.value.startsWith('en'));
const labels = computed(() =>
  isEn.value
    ? {
        params: 'Parameters',
        param: 'Parameter',
        type: 'Type',
        default: 'Default',
        description: 'Description',
        returns: 'Returns',
      }
    : {
        params: '参数',
        param: '参数',
        type: '类型',
        default: '默认值',
        description: '说明',
        returns: '返回值',
      },
);

const textOf = (item: { description: string; descriptionEn?: string }): string =>
  (isEn.value ? item.descriptionEn || '' : item.description) || '—';

const columns = computed(() => [
  { key: 'name', title: labels.value.param, kind: 'code' as const },
  { key: 'type', title: labels.value.type, kind: 'type' as const },
  { key: 'default', title: labels.value.default, kind: 'value' as const },
  { key: 'description', title: labels.value.description, kind: 'text' as const },
]);

const rows = computed(() =>
  props.params.map((item) => ({
    name: `${item.name}${item.required ? '' : '?'}`,
    type: item.type,
    default: item.default,
    description: plainText(textOf(item)),
  })),
);
</script>

<template>
  <section class="api function-api">
    <template v-if="params.length">
      <h4>{{ labels.params }}</h4>
      <DocTable :columns="columns" :rows="rows" :type-links="typeLinks" />
    </template>
    <p class="function-api__returns">
      <strong>{{ labels.returns }}</strong>
      <TypeText :text="returns.type || 'void'" :links="typeLinks" />
      <span v-if="textOf(returns) !== '—'">— {{ plainText(textOf(returns)) }}</span>
    </p>
  </section>
</template>

<style scoped>
.function-api h4 {
  margin: var(--uilo-space-4) 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}

.function-api__returns {
  margin: var(--uilo-space-3) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
}

.function-api__returns code {
  margin: 0 var(--uilo-size-2);
}
</style>
