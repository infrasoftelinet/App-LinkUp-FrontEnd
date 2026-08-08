<template>
  <div class="w-full overflow-x-auto">
    <template v-if="serverSideMode">
      <EasyDataTable
        class="app-table"
        :headers="headers"
        :items="items"
        border-cell
        empty-message="Sin Registros para mostrar"
        :loading="loading"
        table-class-name="table"
        :theme-color="colors.primary()"
        :hide-rows-per-page="false"
        rows-per-page-message="Registro por página"
        :rows-items="[10, 25, 50, 100]"
        buttons-pagination
        :server-items-length="total"
        v-model:server-options="serverOptions"
        show-index
        :id="id"
      >
        <template v-for="slot of Object.keys($slots)" v-slot:[slot]="props">
          <slot :name="slot" v-bind="props" />
        </template>
      </EasyDataTable>
    </template>
    <template v-else>
      <EasyDataTable
        class="app-table"
        :headers="headers"
        :items="items"
        border-cell
        empty-message="Sin Registros para mostrar"
        :loading="loading"
        table-class-name="table"
        :theme-color="colors.primary()"
        :hide-rows-per-page="false"
        rows-per-page-message="Registro por página"
        :rows-items="[10, 25, 50, 100]"
        buttons-pagination
        :server-items-length="total"
        v-model:server-items-length="serverOptions"
        show-index
        :id="id"
      >
        <template v-for="slot of Object.keys($slots)" v-slot:[slot]="props">
          <slot :name="slot" v-bind="props" />
        </template>
      </EasyDataTable>
    </template>
  </div>
</template>
<script lang="ts" setup>
// vue
import { watch, PropType, ref } from "vue";

// datatable
import EasyDataTable from "vue3-easy-data-table";
import type {
  Header,
  Item,
  ServerOptions,
  SortType,
} from "vue3-easy-data-table";

// helpers
import { generateRandomString } from "../helpers/functions";

// constants
import colors from "../constants/colors";

const emit = defineEmits(["change-pagination"]);

const props = defineProps({
  id: {
    type: String,
    default: generateRandomString(10),
  },
  headers: {
    type: Array as PropType<Header[]>,
    required: true,
  },
  items: {
    type: Array as PropType<Item[]>,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  responsive: {
    type: Boolean,
    default: true,
  },
  total: {
    type: Number,
  },
  page: {
    type: Number,
    default: 1,
  },
  perPage: {
    type: Number,
    default: 10,
  },
  serverSideMode: {
    type: Boolean,
    default: true,
  },
  sortBy: {
    type: String,
    default: "",
  },
  sortType: {
    type: String as PropType<SortType>,
    default: "asc",
  },
});

const serverOptions = ref<ServerOptions>({
  page: props.page,
  rowsPerPage: props.perPage,
  sortBy: props.sortBy,
  sortType: props.sortType,
});

const loadFromServer = (runEmit: boolean = true) => {
  if (runEmit) {
    emit(
      "change-pagination",
      serverOptions.value.page,
      serverOptions.value.rowsPerPage,
      serverOptions.value.sortBy || "",
      serverOptions.value.sortType || ""
    );
  }
};

watch(
  serverOptions,
  () => {
    loadFromServer();
  },
  { deep: true }
);

// watch to props.page
watch(
  () => props.page,
  (newVal) => {
    serverOptions.value.page = newVal;
  },
  { immediate: true }
);

// watch to props.perPage
watch(
  () => props.perPage,
  (newVal) => {
    serverOptions.value.rowsPerPage = newVal;
  },
  { immediate: true }
);
</script>
<style scoped>
.app-table {
  --easy-table-border: 1px solid v-bind(colors.slate[200]());
  --easy-table-row-border: 1px solid #fff;

  --easy-table-header-font-size: 14px;
  --easy-table-header-height: 20px;
  --easy-table-header-font-color: v-bind(colors.dark());
  --easy-table-header-background-color: v-bind(colors.slate[200]());

  --easy-table-header-item-padding: 10px 15px;

  --easy-table-body-even-row-font-color: #fff;
  --easy-table-body-even-row-background-color: #4c5d7a;

  --easy-table-body-row-font-color: #000;
  --easy-table-body-row-background-color: #fff;
  --easy-table-body-row-height: 50px;
  --easy-table-body-row-font-size: 14px;

  --easy-table-body-row-hover-font-color: #2d3a4f;
  --easy-table-body-row-hover-background-color: #eee;

  --easy-table-body-item-padding: 10px 15px;

  --easy-table-footer-background-color: v-bind(colors.slate[200]());
  --easy-table-footer-font-color: v-bind(colors.dark());
  --easy-table-footer-font-size: 14px;
  --easy-table-footer-padding: 0px 10px;
  --easy-table-footer-height: 50px;

  --easy-table-scrollbar-track-color: #2d3a4f;
  --easy-table-scrollbar-color: #2d3a4f;
  --easy-table-scrollbar-thumb-color: #4c5d7a;
  --easy-table-scrollbar-corner-color: #2d3a4f;

  --easy-table-loading-mask-background-color: #d8e1ee;
}

.lds-ring {
  --26774109: red;
}
</style>
