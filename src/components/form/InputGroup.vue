<template>
  <div class="mt-1 relative rounded-md shadow-sm">
    <slot />
    <div class="absolute inset-y-0 right-0 flex items-center">
      <slot name="append" />
    </div>
  </div>
</template>
