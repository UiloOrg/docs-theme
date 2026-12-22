<script setup lang="ts">
import { UTable, type TableColumn, type TableRow } from '@uilo/kit-table';

import { linkInlineCodeTypes } from '../type-links';

import TypeText from './TypeText.vue';

type CellKind = 'text' | 'code' | 'type' | 'value' | 'html' | 'params';

interface DocTableColumn extends TableColumn {
  kind?: CellKind;
}

interface ParamItem {
  name?: string;
  type?: string;
}

const props = defineProps<{
  columns: DocTableColumn[];
  rows: TableRow[];
  typeLinks?: Record<string, string> | undefined;
}>();

const kindOf = (key: string): CellKind =>
  props.columns.find((column) => column.key === key)?.kind ?? 'text';

const cellText = (row: TableRow, key: string): string => {
  const value = row[key];
  return value === undefined || value === null ? '' : String(value);
};

const linkedHtml = (row: TableRow, key: string): string =>
  linkInlineCodeTypes(cellText(row, key), props.typeLinks ?? {});

const paramItems = (value: unknown): ParamItem[] =>
  Array.isArray(value) ? (value as ParamItem[]) : [];
</script>

<template>
  <UTable :columns="columns" :rows="rows" size="sm" bordered>
    <template #cell="{ column, row }">
      <template v-if="kindOf(column.key) === 'code'">
        <code>{{ cellText(row, column.key) }}</code>
      </template>
      <template v-else-if="kindOf(column.key) === 'type'">
        <TypeText :text="cellText(row, column.key)" :links="typeLinks" />
      </template>
      <template v-else-if="kindOf(column.key) === 'value'">
        <code>{{ cellText(row, column.key) || '—' }}</code>
      </template>
      <template v-else-if="kindOf(column.key) === 'html'">
        <!-- 单元格来自仓库 Markdown 渲染结果，非用户输入。 -->
        <!-- eslint-disable-next-line vue/no-v-html -->
        <span v-if="cellText(row, column.key)" v-html="linkedHtml(row, column.key)" />
        <span v-else>—</span>
      </template>
      <template v-else-if="kindOf(column.key) === 'params'">
        <template v-if="paramItems(row[column.key]).length">
          <div
            v-for="(param, index) in paramItems(row[column.key])"
            :key="index"
            class="doc-table__param"
          >
            <TypeText :text="`${param.name ?? ''}: ${param.type ?? ''}`" :links="typeLinks" />
          </div>
        </template>
        <span v-else>—</span>
      </template>
      <template v-else>{{ cellText(row, column.key) || '—' }}</template>
    </template>
  </UTable>
</template>

<style scoped>
.doc-table__param + .doc-table__param {
  margin-top: calc(var(--uilo-space-1) / 2);
}
</style>
