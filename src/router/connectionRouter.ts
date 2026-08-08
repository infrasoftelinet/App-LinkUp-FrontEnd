import { RouteRecordRaw } from "vue-router";

// views
import ListConnections from "../views/admin/connections/ListConnections.vue";
import ConnectionsByCompanyAndAccessPoint from "../views/admin/connections/ConenctionsByClientAndAccessPoint.vue"

const routes: RouteRecordRaw[] = [
  {
    path: "connections",
    component: ListConnections,
    name: "connections.list",
    meta: {
      title: "Conexiones",
      requierdAuth: true,
      roles: ['*']
    },
  }
];

export default routes;
