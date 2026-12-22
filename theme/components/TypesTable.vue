<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import { plainText } from '../format';

import DocTable from './DocTable.vue';

interface TypeMember {
  name: string;
  type?: string;
  value?: string;
  required?: boolean;
  default?: string;
  description: string;
  descriptionEn?: string;
}

const props = defineProps<{
  types?: {
    name: string;
    kind: 'interface' | 'type' | 'enum';
    typeText: string;
    description: string;
    descriptionEn?: string;
    members: TypeMember[];
  }[];
  typeLinks?: Record<string, string> | undefined;
}>();

const { lang } = useData();
const isEn = computed(() => String(lang.value ?? '').startsWith('en'));
const labels = computed(() =>
  isEn.value
    ? {
        title: 'Type definitions',
        field: 'Field',
        type: 'Type',
        default: 'Default',
        description: 'Description',
        interface: 'Interface',
        typeAlias: 'Type alias',
        enum: 'Enum',
        enumMember: 'Member',
        value: 'Value',
      }
    : {
        title: '类型定义',
        field: '字段',
        type: '类型',
        default: '默认值',
        description: '说明',
        interface: '接口',
        typeAlias: '类型别名',
        enum: '枚举',
        enumMember: '枚举成员',
        value: '值',
      },
);

const enumColumns = computed(() => [
  { key: 'name', title: labels.value.enumMember, kind: 'code' as const },
  { key: 'value', title: labels.value.value, kind: 'code' as const },
  { key: 'description', title: labels.value.description, kind: 'text' as const },
]);

const memberColumns = computed(() => [
  { key: 'name', title: labels.value.field, kind: 'code' as const },
  { key: 'type', title: labels.value.type, kind: 'type' as const },
  { key: 'default', title: labels.value.default, kind: 'value' as const },
  { key: 'description', title: labels.value.description, kind: 'text' as const },
]);

const descriptionOf = (item: { description: string; descriptionEn?: string }): string =>
  plainText((isEn.value ? item.descriptionEn || item.description : item.description) || '—');

const enumRowsOf = (item: { members: TypeMember[] }) =>
  item.members.map((member) => ({
    name: member.name,
    value: member.value ?? '',
    description: descriptionOf(member),
  }));

const memberRowsOf = (item: { members: TypeMember[] }) =>
  item.members.map((member) => ({
    name: `${member.name}${member.required ? '' : '?'}`,
    type: member.type ?? '',
    default: member.default ?? '',
    description: descriptionOf(member),
  }));

const types = computed(() => props.types ?? []);
</script>

<template>
  <section v-if="types.length" class="types-api">
    <h3>{{ labels.title }}</h3>
    <article
      v-for="item in types"
      :id="`type-${item.name}`"
      :key="item.name"
      class="types-api__item"
    >
      <h4>
        <code>{{ item.name }}</code>
        <span class="types-api__kind">
          {{
            item.kind === 'type'
              ? labels.typeAlias
              : item.kind === 'enum'
                ? labels.enum
                : labels.interface
          }}
        </span>
      </h4>
      <p v-if="item.descriptionEn || item.description" class="types-api__desc">
        {{ plainText(isEn.value ? item.descriptionEn || item.description : item.description) }}
      </p>
      <pre
        v-if="item.kind === 'type'"
        class="types-api__code"
      ><code>{{ item.typeText }}</code></pre>
      <DocTable
        v-else-if="item.kind === 'enum'"
        :columns="enumColumns"
        :rows="enumRowsOf(item)"
        :type-links="typeLinks"
      />
      <DocTable
        v-else-if="item.members.length"
        :columns="memberColumns"
        :rows="memberRowsOf(item)"
        :type-links="typeLinks"
      />
    </article>
  </section>
</template>

<style scoped>
.types-api {
  margin-top: var(--uilo-space-6);
}

.types-api h3 {
  margin: var(--uilo-space-4) 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
}

.types-api__item {
  scroll-margin-top: calc(var(--vp-nav-height, var(--uilo-size-16)) + var(--uilo-space-4));
}

.types-api__item + .types-api__item {
  margin-top: var(--uilo-space-4);
}

.types-api h4 {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  margin: 0 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-13);
}

.types-api__kind {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-normal);
}

.types-api__desc {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.types-api__code {
  margin: 0;
  padding: var(--uilo-space-3);
  overflow: auto;
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}
</style>
