<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import { plainText } from '../format';

import DocTable from './DocTable.vue';

interface ClassParam {
  name: string;
  type: string;
  required?: boolean;
  default?: string;
  description?: string;
  descriptionEn?: string;
}

interface ClassMember {
  name: string;
  type: string;
  description?: string;
  descriptionEn?: string;
}

const props = defineProps<{
  classes?: {
    name: string;
    signature?: string;
    description?: string;
    descriptionEn?: string;
    deprecated?: string;
    deprecatedEn?: string;
    since?: string;
    params?: ClassParam[];
    members?: ClassMember[];
  }[];
  typeLinks?: Record<string, string> | undefined;
}>();

const { lang } = useData();
const isEn = computed(() => String(lang.value ?? '').startsWith('en'));
const labels = computed(() =>
  isEn.value
    ? {
        params: 'Parameters',
        param: 'Parameter',
        type: 'Type',
        default: 'Default',
        description: 'Description',
        members: 'Members',
        member: 'Member',
        deprecated: 'Deprecated',
        since: 'Since',
      }
    : {
        params: '参数',
        param: '参数',
        type: '类型',
        default: '默认值',
        description: '说明',
        members: '成员',
        member: '成员',
        deprecated: '已废弃',
        since: '始于',
      },
);

const paramColumns = computed(() => [
  { key: 'name', title: labels.value.param, kind: 'code' as const },
  { key: 'type', title: labels.value.type, kind: 'type' as const },
  { key: 'default', title: labels.value.default, kind: 'value' as const },
  { key: 'description', title: labels.value.description, kind: 'text' as const },
]);

const memberColumns = computed(() => [
  { key: 'name', title: labels.value.member, kind: 'code' as const },
  { key: 'type', title: labels.value.type, kind: 'type' as const },
  { key: 'description', title: labels.value.description, kind: 'text' as const },
]);

const descriptionOf = (item: { description?: string; descriptionEn?: string }): string =>
  (isEn.value ? item.descriptionEn || '' : item.description || '') || '—';

const deprecatedOf = (item: { deprecated?: string; deprecatedEn?: string }): string =>
  isEn.value ? item.deprecatedEn || '' : item.deprecated || '';

const paramRowsOf = (item: { params?: ClassParam[] }) =>
  (item.params ?? []).map((param) => ({
    name: `${param.name}${param.required ? '' : '?'}`,
    type: param.type,
    default: param.default ?? '',
    description: plainText(descriptionOf(param)),
  }));

const memberRowsOf = (item: { members?: ClassMember[] }) =>
  (item.members ?? []).map((member) => ({
    name: member.name,
    type: member.type,
    description: plainText(descriptionOf(member)),
  }));

const classes = computed(() => props.classes ?? []);
</script>

<template>
  <section class="api class-api">
    <article v-for="item in classes" :key="item.name" class="class-api__item">
      <h4>
        <code>{{ item.name }}</code>
      </h4>
      <pre v-if="item.signature" class="class-api__code"><code>{{ item.signature }}</code></pre>
      <p v-if="descriptionOf(item) !== '—'" class="class-api__desc">
        {{ plainText(descriptionOf(item)) }}
      </p>
      <p v-if="deprecatedOf(item)" class="class-api__deprecated">
        <strong>{{ labels.deprecated }}</strong
        >：{{ plainText(deprecatedOf(item)) }}
      </p>
      <p v-if="item.since" class="class-api__since">
        <strong>{{ labels.since }}</strong
        >：{{ item.since }}
      </p>
      <template v-if="item.params?.length">
        <h5>{{ labels.params }}</h5>
        <DocTable :columns="paramColumns" :rows="paramRowsOf(item)" :type-links="typeLinks" />
      </template>
      <template v-if="item.members?.length">
        <h5>{{ labels.members }}</h5>
        <DocTable :columns="memberColumns" :rows="memberRowsOf(item)" :type-links="typeLinks" />
      </template>
    </article>
  </section>
</template>

<style scoped>
.class-api {
  margin-top: var(--uilo-space-6);
}

.class-api__item + .class-api__item {
  margin-top: var(--uilo-space-4);
}

.class-api h4 {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-16);
  font-weight: var(--uilo-font-weight-semibold);
}

.class-api__code {
  margin: 0 0 var(--uilo-space-2);
}

.class-api__desc {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
}

.class-api__deprecated {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-state-danger);
}

.class-api__since {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
}

.class-api h5 {
  margin: var(--uilo-space-4) 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}
</style>
