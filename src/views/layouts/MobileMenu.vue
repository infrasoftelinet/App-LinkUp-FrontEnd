<template>
  <div class="mobile-menu md:hidden">
    <div class="mobile-menu-bar">
      <router-link :to="{ name: 'dashboard' }" class="flex mr-auto">
        <AppLogo />
      </router-link>
      <MobileMenuToggler>
        <Icon name="bar-chart" />
      </MobileMenuToggler>
    </div>
    <div class="scrollable">
      <MobileMenuToggler ref="closeMenu">
        <Icon name="x-circle" />
      </MobileMenuToggler>
      <ul class="scrollable__content py-2">
        <li
          v-for="item in menu.filter((i) => {
            if (i.onlySuperAdmin) {
              if (userLogged?.role == userRoles.ADMIN_ROL) {
                return true;
              } else {
                return false;
              }
            } else if (i.onlyClient) {
              if (userLogged?.role != userRoles.ADMIN_ROL) {
                return true;
              } else {
                return false;
              }
            }
            return true;
          })"
        >
          <router-link
            :to="{ name: item.routeName }"
            class="menu"
            @click="closeMenu.handleMenu()"
          >
            <div class="menu__icon">
              <Icon v-if="item.icon" :name="item.icon" />
            </div>
            <div class="menu__title">{{ item.text }}</div>
          </router-link>
        </li>
      </ul>
    </div>
  </div>
</template>
<script lang="ts" setup>
// vue
import { ref } from "vue";

// vue-router
import { useRouter } from "vue-router";

// store
import useAuthStore from "../../stores/authStore";

// components
import AppLogo from "../../components/AppLogo.vue";
import MobileMenuToggler from "../../components/MobileMenuToggler.vue";
import Icon from "../../components/Icon.vue";

// constants
import menu from "../../constants/menu";
import userRoles from "../../constants/rolesUser";

const closeMenu: any = ref(null);

const { currentRoute } = useRouter();

const { userLogged } = useAuthStore();
</script>
