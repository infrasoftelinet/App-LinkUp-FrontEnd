<template>
  <nav class="side-nav">
    <router-link :to="{ name: 'dashboard' }" class="intro-x flex items-center">
      <AppLogo class="w-full" />
    </router-link>
    <div class="side-nav__devider my-6"></div>
    <ul>
      <li
        v-for="item in menu
          .filter((i) => {
            if (i.roles.length == 1) {
              if (i.roles[0] == userLogged?.role?.id || i.roles[0] == -1) {
                return true;
              }
              return false;
            } else {
              return i.roles.includes(Number(userLogged?.role?.id));
            }
          })
          .filter((i) => {
            if (i.onlySuperAdmin) {
              if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
                return true;
              } else {
                return false;
              }
            } else if (i.onlyClient) {
              if (userLogged?.role?.id != userRoles.ADMIN_ROL.id) {
                return true;
              } else {
                return false;
              }
            }
            return true;
          })
          .filter((i) => {
            if (i.onlyClientWithLinkpage) {
              if (
                userLogged?.role?.id == userRoles.ADMIN_ROL.id ||
                userLogged?.company?.useLinkPage
              ) {
                return true;
              } else {
                return false;
              }
            }
            return true;
          })
          .filter((i) => {
            if (
              i.onlyClientWithIntegrations &&
              i.onlyClientWithIntegrations.length > 0
            ) {
              if (
                userLogged?.role?.id == userRoles.ADMIN_ROL.id ||
                (userLogged?.company?.integrationCustomer &&
                  i.onlyClientWithIntegrations.includes(
                    userLogged?.company?.integrationCustomer
                  ))
              ) {
                return true;
              } else {
                return false;
              }
            }
            return true;
          })
          .filter((i) => {
            if (i.onlyPlatforms && i.onlyPlatforms.length > 0) {
              return validateUserUsePlatforms(i.onlyPlatforms);
            }
            return true;
          })"
      >
        <template v-if="item.subItems?.length && item.subItems.length > 0">
          <a
            href="#"
            class="side-menu"
            :id="item.id"
            @click="openOrCloseMenu(item.id)"
          >
            <div class="side-menu__icon">
              <Icon v-if="item.icon" :name="item.icon" />
            </div>
            <div class="side-menu__title">
              {{ item.text }}
              <Icon name="chevron-down" class="menu__sub-icon" />
            </div>
          </a>
          <ul class="" :id="`sub_items_${item.id}`">
            <li
              v-for="subItem in item.subItems
                .filter((i) => {
                  if (i.roles.length == 1) {
                    if (
                      i.roles[0] == userLogged?.role?.id ||
                      i.roles[0] == -1
                    ) {
                      return true;
                    }
                    return false;
                  } else {
                    return i.roles.includes(Number(userLogged?.role?.id));
                  }
                })
                .filter((i) => {
                  if (i.onlySuperAdmin) {
                    if (userLogged?.role?.id == userRoles.ADMIN_ROL.id) {
                      return true;
                    } else {
                      return false;
                    }
                  } else if (i.onlyClient) {
                    if (userLogged?.role?.id != userRoles.ADMIN_ROL.id) {
                      return true;
                    } else {
                      return false;
                    }
                  }
                  return true;
                })
                .filter((i) => {
                  if (i.onlyClientWithLinkpage) {
                    if (
                      userLogged?.role?.id == userRoles.ADMIN_ROL.id ||
                      userLogged?.company?.useLinkPage
                    ) {
                      return true;
                    } else {
                      return false;
                    }
                  }
                  return true;
                })
                .filter((i) => {
                  if (
                    i.onlyClientWithIntegrations &&
                    i.onlyClientWithIntegrations.length > 0
                  ) {
                    if (
                      userLogged?.role?.id == userRoles.ADMIN_ROL.id ||
                      (userLogged?.company?.integrationCustomer &&
                        i.onlyClientWithIntegrations.includes(
                          userLogged?.company?.integrationCustomer
                        ))
                    ) {
                      return true;
                    } else {
                      return false;
                    }
                  }
                  return true;
                })
                .filter((i) => {
                  if (i.onlyPlatforms && i.onlyPlatforms.length > 0) {
                    return validateUserUsePlatforms(i.onlyPlatforms);
                  }
                  return true;
                })"
            >
              <router-link
                :to="{
                  name: subItem.routeName,
                  params: subItem.params,
                }"
                class="side-menu"
                :class="{
                  'side-menu--active': subItem.routeName == currentRoute.name,
                }"
              >
                <div class="side-menu__icon">
                  <Icon v-if="subItem.icon" :name="subItem.icon" />
                </div>
                <div class="side-menu__title">{{ subItem.text }}</div>
              </router-link>
            </li>
          </ul>
        </template>
        <template v-else>
          <router-link
            :to="{
              name: item.routeName,
              params: item.params,
            }"
            class="side-menu"
            :class="{
              'side-menu--active': item.routeName == currentRoute.name,
            }"
            :id="item.id"
            @click="openOrCloseMenu(item.id)"
          >
            <div class="side-menu__icon">
              <Icon v-if="item.icon" :name="item.icon" />
            </div>
            <div class="side-menu__title">{{ item.text }}</div>
          </router-link>
        </template>
      </li>
    </ul>
  </nav>
</template>
<script lang="ts" setup>
// vue-router
import { useRouter } from "vue-router";

// store
import useAuthStore from "../../stores/authStore";

// components
import AppLogo from "../../components/AppLogo.vue";
import Icon from "../../components/Icon.vue";

// constants
import menu from "../../constants/menu";
import userRoles from "../../constants/rolesUser";

// helpers
import { validateUserUsePlatforms } from "../../helpers/userValidations";

const { currentRoute } = useRouter();

const { userLogged } = useAuthStore();

const closeAllSubMenu = () => {
  const subMenus = document.querySelectorAll(".side-menu__sub-open");
  subMenus.forEach((subMenu) => {
    subMenu.classList.remove("side-menu__sub-open");
  });

  // remove class `side-menu--active` to all a tag menu
  const menus = document.querySelectorAll(".side-menu--active");
  menus.forEach((menu) => {
    menu.classList.remove("side-menu--active");
  });
};

const openSubMenu = (menuId: string) => {
  closeAllSubMenu();
  const subMenu = document.getElementById(`sub_items_${menuId}`);
  if (subMenu) {
    subMenu.classList.toggle("side-menu__sub-open");
  }
  // add class `side-menu--active` to a tag menu with id = menuId
  const menu = document.getElementById(`${menuId}`);
  if (menu) {
    menu.classList.toggle("side-menu--active");
  }
};

const openOrCloseMenu = (menuId: string) => {
  // if a tag with id = menuId has class side-menu--active, close
  const menu = document.getElementById(`${menuId}`);
  if (menu?.classList.contains("side-menu--active")) {
    closeAllSubMenu();
  } else {
    openSubMenu(menuId);
  }
};
</script>
