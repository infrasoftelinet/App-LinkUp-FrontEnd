import {
  createRouter,
  createWebHistory,
  NavigationGuardNext,
  RouteMeta,
  RouteRecordRaw,
} from "vue-router";

// views
import IndexView from "../views/index.vue";
import DashboardView from "../views/admin/Dashboard.vue";
import AdminLayout from "../views/layouts/AdminLayout.vue";
import PublicLayout from "../views/layouts/PublicLayout.vue";
import View404 from "../views/404.vue";
import ViewPortal from "../views/public/ViewPortal.vue";
import ViewLinkPage from "../views/public/ViewLinkPage.vue";

// routers
import AuthRoutes from "./authRouter";
import UsersRoutes from "./usersRouter";
import CompaniesRoutes from "./CompaniesRouter";
import LocationsRoutes from "./LocationsRouter";
import PortalRoutes from "./portalsRouter";
import AccessPointRoutes from "./accessPointRouter";
import ConnectionsRoutes from "./connectionRouter";
import LinkPagesRouter from "./linkPagesRouter";
import MarketingReport from "./reportsRouter";

// store
import useAuthStore from "../stores/authStore";
import notificationsUtils from "../utils/notificationsUtils";
import { User } from "../types/userTypes";
import rolesUser from "../constants/rolesUser";

type RouteMetaApp = RouteMeta & {
  title: string,
  requierdAuth: boolean,
  roles: string[],
  onlyClientWithLinkpage?: boolean,
  onlyClientWithIntegrations?: number[],
}

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    component: IndexView,
    name: "index",
    redirect: "/admin/dashboard",
    meta: {
      title: "App",
      requierdAuth: true,
    },
  },
  {
    path: "/admin",
    component: AdminLayout,
    name: "admin.index",
    redirect: "dashboard",
    meta: {
      title: "Admin",
      requierdAuth: true,
      roles: ["*"],
    },
    children: [
      {
        path: "dashboard",
        name: "dashboard",
        component: DashboardView,
        meta: {
          title: "Dashboard",
          requierdAuth: true,
          roles: ["*"],
        },
      },
      ...UsersRoutes,
      ...CompaniesRoutes,
      ...LocationsRoutes,      
      ...PortalRoutes,
      ...AccessPointRoutes,
      ...ConnectionsRoutes,
      ...LinkPagesRouter,
      ...MarketingReport,
    ],
  },
  ...AuthRoutes,
  {
    path: "/public",
    component: PublicLayout,
    name: "public.index",
    redirect: "/public/portal",
    meta: {
      title: "Public",
      requierdAuth: false,
    },
    children: [
      {
        path: "portal/:id",
        component: ViewPortal,
        name: "public.portal.view",
        meta: {
          title: "Portal Cautivo",
          requierdAuth: false,
        },
      },
      {
        path: "portal/fortinet/:id",
        component: ViewPortal,
        name: "public.portal.fortinet",
        meta: {
          title: "Portal Cautivo",
          requierdAuth: false,
        },
      },
      {
        path: "link-page/:id/:clientMac?/:fullname?/:dni?",
        component: ViewLinkPage,
        name: "public.link-page.view",
        meta: {
          title: "Link Page",
          requierdAuth: false,
        },
      },
    ],
  },
  {
    path: "/404",
    name: "notFound",
    component: View404,
    meta: {
      requierdAuth: false,
    },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "notFoundDefault",
    redirect: "/404",
    meta: {
      requierdAuth: false,
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

const validateOtherPermissions = (meta: RouteMetaApp, userLogged: User): boolean => {
  // permission onlyClientWithLinkpage
  if (meta.onlyClientWithLinkpage) {
    if (userLogged.role?.id == rolesUser.ADMIN_ROL.id){
      return true;
    }
    return Boolean(userLogged.company?.useLinkPage) ?? false
  }

  // permission onlyClientWithIntegrations
  if (meta.onlyClientWithIntegrations && meta.onlyClientWithIntegrations?.length> 0) {
    if (userLogged.role?.id == rolesUser.ADMIN_ROL.id){
      return true;
    }
    if (userLogged.company?.integrationCustomer && meta.onlyClientWithIntegrations.includes(userLogged.company.integrationCustomer)) {
      return true;
    } else {
      return false;
    }
  }
  return true;
};

const errorRedirectAfterValidationPermissionFaild = (
  next: NavigationGuardNext
) => {
  notificationsUtils.error("No tiene los permisos para esta sección!");
  next({ name: "dashboard" });
};

const validationRolesFromMeta = (
  meta: RouteMeta,
  userLogged: User
): boolean => {
  const rolesMeta: any = meta.roles;

  if (rolesMeta.length == 1 && rolesMeta[0] == "*") {
    return true;
  } else if (rolesMeta.length == 1 && rolesMeta[0] == userLogged?.role?.id) {
    return true;
  } else if (rolesMeta.indexOf(userLogged?.role?.id) > -1) {
    return true;
  } else {
    return false;
  }
};

router.beforeEach((to, from, next) => {
  const { isAuthenticated, userLogged } = useAuthStore();
  if (to.name !== "auth.login" && !isAuthenticated && to.meta.requierdAuth)
    next({ name: "auth.login" });
  if (to.name === "auth.login" && isAuthenticated) next({ name: "dashboard" });

  if (userLogged && to.meta != undefined && to.meta.roles) {
    const metaRouteApp: RouteMetaApp = {
      requierdAuth: to.meta.requierdAuth ? Boolean() : false,
      title: to.meta.title ? String() : "",
      roles: to.meta.roles ? Array() : [],
      onlyClientWithLinkpage: to.meta.onlyClientWithLinkpage ? Boolean(to.meta.onlyClientWithLinkpage) : false,
      onlyClientWithIntegrations: to.meta.onlyClientWithIntegrations ? Array(to.meta.onlyClientWithIntegrations).map(item => Number(item)) : [],
    }
    if (validationRolesFromMeta(to.meta, userLogged)) {
      if (validateOtherPermissions(metaRouteApp, userLogged)) {
        next();
      } else {
        errorRedirectAfterValidationPermissionFaild(next);
      }
    } else {
      errorRedirectAfterValidationPermissionFaild(next);
    }
  } else next();
});

export default router;
