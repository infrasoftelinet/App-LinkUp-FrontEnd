import { RouteRecordRaw } from "vue-router";

// views
import ListAccessPoints from "../views/admin/accessPoint/ListAccessPoints.vue";

// constants
import rolesUser from "../constants/rolesUser";

const routes: RouteRecordRaw[] = [
  {
    path: "access-point",
    component: ListAccessPoints,
    name: "accessPoint.list",
    meta: {
      title: "Puntos de accesos",
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id],
    },
  },
];

export default routes;
