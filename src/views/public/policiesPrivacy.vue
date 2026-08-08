<template>
  <div class="ck">
    <div class="ck">
      <div class="ck-content">
        <div v-html="policies"></div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
defineProps({
  policies: {
    type: String,
  },
});
</script>
