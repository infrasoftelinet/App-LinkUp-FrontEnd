import { MenuItem } from "../types/menuTypes";
import { CUSTOMER_INTEGRATION_LOCATEL } from "../constants/customerIntegration";

// constants
import rolesUser from "../constants/rolesUser";
import { MERAKI } from "./platforms";

const menu: MenuItem[] = [
  {
    id: "home",
    icon: "home",
    routeName: "dashboard",
    text: "Dashboard",
    onlySuperAdmin: false,
    roles: [-1],
  },
  {
    id: "companies",
    icon: "users",
    routeName: "companies.list",
    text: "Clientes",
    onlySuperAdmin: true,
    roles: [rolesUser.ADMIN_ROL.id],
  },
  {
    id: "locations",
    icon: "map-pin",
    routeName: "locations.list",
    text: "Localidades",
    onlySuperAdmin: false,
    roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id],
  },
  {
    id: "users",
    icon: "users",
    routeName: "users.list",
    text: "Usuarios",
    onlySuperAdmin: true,
    roles: [rolesUser.ADMIN_ROL.id],
  },
  {
    id: "portals",
    icon: "layout",
    routeName: "portals.list",
    text: "Portales Cautivos",
    onlySuperAdmin: false,
    roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id],
  },
  {
    id: "accessPoints",
    icon: "airplay",
    routeName: "accessPoint.list",
    text: "Puntos de Accesos",
    onlySuperAdmin: false,
    roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id],
  },
  {
    icon: "link",
    routeName: "linkPages.index",
    text: "Link Pages",
    onlySuperAdmin: false,
    onlyClientWithLinkpage: true,
    id: "linkPages",
    roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id],
  },
  {
    id: "reports",
    icon: "file-text",
    routeName: "connections.list",
    text: "Reportes",
    onlySuperAdmin: false,
    roles: [-1],
    subItems: [
      {
        id: "connections",
        icon: "radio",
        routeName: "connections.list",
        text: "Conexiones",
        onlySuperAdmin: false,
        roles: [-1],
      },
      {
        id: "marketing-report",
        icon: "layout",
        routeName: "reports.marketing",
        text: "Portal cautivo",
        onlySuperAdmin: false,
        roles: [-1],
      },
      {
        id: "link-page-report",
        icon: "file-text",
        routeName: "link-pages.report",
        text: "Link page",
        onlySuperAdmin: false,
        onlyClientWithLinkpage: true,
        roles: [
          rolesUser.ADMIN_ROL.id,
          rolesUser.COMPANY_ADMIN_ROL.id,
          rolesUser.COMPANY_USER_ROL.id,
        ],
      },
      {
        id: "integration-report",
        icon: "file-text",
        routeName: "reports.integration",
        text: "Ventas por cliente",
        onlySuperAdmin: false,
        onlyClientWithIntegrations: [CUSTOMER_INTEGRATION_LOCATEL],
        roles: [-1],
      },
      {
        id: "passerby-report",
        icon: "file-text",
        routeName: "reports.passerby-report",
        text: "Transeúntes",
        onlySuperAdmin: false,
        roles: [-1],
        onlyPlatforms: [MERAKI]
      },
    ],
  },
  {
    id: "policies",
    icon: "edit",
    routeName: "companies.policies",
    text: "Política de privacidad",
    onlySuperAdmin: false,
    onlyClient: true,
    roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id],
  },
];

export default menu;
