import { RouteRecordRaw } from "vue-router";

// views
import MarketingReport from "../views/admin/reports/marketing.vue";
import IntegrationReport from "../views/admin/reports/Integration.vue";
import TotalAccessPointsByClient from "../views/admin/reports/TotalAccessPointsByClient.vue"
import PasserbyReportVue from "../views/admin/reports/PasserbyReport.vue";

// constants
import { CUSTOMER_INTEGRATION_LOCATEL } from "../constants/customerIntegration";
import rolesUser from '../constants/rolesUser'

const routes: RouteRecordRaw[] = [
  {
    path: "reports-marketing",
    component: MarketingReport,
    name: "reports.marketing",
    meta: {
      title: "Reporte portal cautivo",
      requierdAuth: true,
      roles: ['*']
    },
  },
  {
    path: "reports-integration",
    component: IntegrationReport,
    name: "reports.integration",
    meta: {
      title: "Reporte ventas por cliente",
      requierdAuth: true,
      roles: ['*'],
      onlyClientWithIntegrations: [CUSTOMER_INTEGRATION_LOCATEL]
    },
  },
  {
    path: "reports-total-access-point-by-client",
    component: TotalAccessPointsByClient,
    name: "reports.total-access-point-by-client",
    meta: {
      title: "Reporte access point por cliente",
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id]
    },
  },
  {
    path: "passerby-report",
    component: PasserbyReportVue,
    name: "reports.passerby-report",
    meta: {
      title: "Reporte de transeúntes",
      requierdAuth: true,
      roles: ['*']
    },
  }
];

export default routes;
