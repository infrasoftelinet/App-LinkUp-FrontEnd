<template>
  <a href="javascript:;" class="mobile-menu-toggler" @click="handleMenu">
    <slot/>
  </a>
</template>
<script lang="ts" setup>
const classActive = 'mobile-menu--active'

const handleMenu = () => {
  const mobileMenu = document.getElementsByClassName('mobile-menu')
  if (mobileMenu) {
    const divMenu = mobileMenu[0]
    if (!divMenu.classList.value.includes(classActive)) {
      divMenu.classList.add(classActive)
    } else {
      divMenu.classList.remove(classActive)
    }
  }
}

defineExpose({
  handleMenu
})
</script>