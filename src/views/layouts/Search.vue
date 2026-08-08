<template>
  <div class="intro-x relative mr-3 sm:mr-6">
    <div class="search hidden sm:block">
      <AppInput
        type="text"
        class="search__input form-control border-transparent"
        placeholder="Search..."
      />
      <Icon
        name="search"
        class-icon="lucide lucide-search search__icon dark:text-slate-500"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import Icon from "../../components/Icon.vue";
import AppInput from "../../components/AppInput.vue";
</script>
