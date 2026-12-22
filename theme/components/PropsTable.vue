<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import { plainText } from '../format';

import DocTable from './DocTable.vue';

interface SlotItem {
  name: string;
  type: string;
  required: boolean;
  description: string;
  params?: { name: string; type: string }[];
}

const properties = defineProps<{
  props: { name: string; type: string; default: string; required: boolean; description: string }[];
  events: { name: string; type: string; required: boolean; description: string }[];
  slots: SlotItem[];
  expose?: { name: string; type: string; required: boolean; description: string }[];
  typeLinks?: Record<string, string> | undefined;
}>();

const { lang } = useData();
const isEn = computed(() => String(lang.value ?? '').startsWith('en'));
const labels = computed(() =>
  isEn.value
    ? {
        props: 'Props',
        prop: 'Prop',
        type: 'Type',
        default: 'Default',
        description: 'Description',
        events: 'Events',
        event: 'Event',
        payload: 'Payload',
        slots: 'Slots',
        slot: 'Slot',
        params: 'Parameters',
        expose: 'Exposed API',
        method: 'Method',
      }
    : {
        props: '属性',
        prop: '属性',
        type: '类型',
        default: '默认值',
        description: '说明',
        events: '事件',
        event: '事件',
        payload: '参数',
        slots: '插槽',
        slot: '插槽',
        params: '参数',
        expose: '实例方法',
        method: '方法',
      },
);

const propColumns = computed(() => [
  { key: 'name', title: labels.value.prop, kind: 'code' as const },
  { key: 'type', title: labels.value.type, kind: 'type' as const },
  { key: 'default', title: labels.value.default, kind: 'value' as const },
  { key: 'description', title: labels.value.description, kind: 'text' as const },
]);

const eventColumns = computed(() => [
  { key: 'name', title: labels.value.event, kind: 'code' as const },
  { key: 'type', title: labels.value.payload, kind: 'type' as const },
  { key: 'description', title: labels.value.description, kind: 'text' as const },
]);

const slotColumns = computed(() => [
  { key: 'name', title: labels.value.slot, kind: 'code' as const },
  { key: 'params', title: labels.value.params, kind: 'params' as const },
  { key: 'description', title: labels.value.description, kind: 'text' as const },
]);

const exposeColumns = computed(() => [
  { key: 'name', title: labels.value.method, kind: 'code' as const },
  { key: 'type', title: labels.value.type, kind: 'type' as const },
  { key: 'description', title: labels.value.description, kind: 'text' as const },
]);

const rowsOf = (
  items: {
    name: string;
    type: string;
    default?: string;
    required?: boolean;
    description: string;
    params?: { name: string; type: string }[];
  }[],
  suffix = false,
) =>
  items.map((item) => ({
    name: `${item.name}${suffix && !item.required ? '?' : ''}`,
    type: item.type,
    default: item.default ?? '',
    description: plainText(item.description),
    params: item.params ?? [],
  }));
</script>

<template>
  <section class="api">
    <h3 id="props">{{ labels.props }}</h3>
    <DocTable
      :columns="propColumns"
      :rows="rowsOf(properties.props, true)"
      :type-links="typeLinks"
    />

    <template v-if="properties.events.length">
      <h3 id="events">{{ labels.events }}</h3>
      <DocTable :columns="eventColumns" :rows="rowsOf(properties.events)" :type-links="typeLinks" />
    </template>

    <template v-if="properties.expose?.length">
      <h3 id="expose">{{ labels.expose }}</h3>
      <DocTable
        :columns="exposeColumns"
        :rows="rowsOf(properties.expose)"
        :type-links="typeLinks"
      />
    </template>

    <template v-if="properties.slots.length">
      <h3 id="slots">{{ labels.slots }}</h3>
      <DocTable :columns="slotColumns" :rows="rowsOf(properties.slots)" :type-links="typeLinks" />
    </template>
  </section>
</template>

<style scoped>
.api {
  margin-top: var(--uilo-space-6);
}

.api h3 {
  scroll-margin-top: calc(var(--vp-nav-height, var(--uilo-size-16)) + var(--uilo-space-4));
  margin: var(--uilo-space-4) 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}
</style>
