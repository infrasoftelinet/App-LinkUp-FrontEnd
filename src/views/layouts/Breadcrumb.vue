<template>
  <nav aria-label="breadcrumb" class="-intro-x mr-auto hidden sm:flex">
    <ol class="breadcrumb">
      <template v-for="item in breadcrumb">
        <li v-if="currentRoute.name == item.routeName" class="breadcrumb-item active" aria-current="page">
          {{ item.text }}
        </li>
        <li class="breadcrumb-item" v-else>
          <router-link :to="{ name: item.routeName }">
            {{  item.text }}
          </router-link>
        </li>
      </template>
    </ol>
  </nav>
</template>
<script lang="ts" setup>
// vue
import { ref, Ref, watchEffect } from "vue";

// vue-router
import { useRouter } from "vue-router";
import { useRoute } from "vue-router";

// types
import { MenuItem } from "../../types/menuTypes";
const { currentRoute } = useRouter();
const route = useRoute();
const breadcrumb: Ref<MenuItem[]> = ref([]);

const setBreadcrumb = () => {
  breadcrumb.value = currentRoute.value.matched.map((match) => {
  return {
    id: String(match.name),
    text: String(match.meta.title),
    routeName: String(match.name),
    onlySuperAdmin: false,
    roles: [-1]
  };
})
}

watchEffect(() => {
  if (route) {
    setBreadcrumb();
  }
});

</script>
