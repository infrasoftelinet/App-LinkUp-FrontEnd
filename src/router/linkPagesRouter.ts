import { RouteRecordRaw } from 'vue-router'

// views
import CreateLinkPage from "../views/admin/linkPages/createLinkPage.vue"
import EditLinkPage from "../views/admin/linkPages/editLinkPage.vue"
import ReportLinkPage from '../views/admin/linkPages/reportLinkPage.vue'
import LinkPages from '../views/admin/linkPages/LinkPages.vue'

// constants
import rolesUser from '../constants/rolesUser'

const routes: RouteRecordRaw[] = [
  {
    path: 'link-pages',
    component: LinkPages,
    name: 'linkPages.index',
    meta: {
      title: 'Link Pages',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id]
    }
  },
  {
    path: 'link-pages/create',
    component: CreateLinkPage,
    name: 'linkPages.create',
    meta: {
      title: 'Crear Link Page',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id]
    }
  },
  // In this moment :id will be null, because a client has a link page now
  // For a second phase, a cliente will have many link pages, them this :id will be the link page id
  {
    path: 'link-pages/edit/:id?',
    component: EditLinkPage,
    name: 'linkPages.edit',
    meta: {
      title: 'Editar Link Page',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id],
      onlyClientWithLinkpage: true,
    }
  },
  {
    path: 'link-pages/report',
    component: ReportLinkPage,
    name: 'link-pages.report',
    meta: {
      title: 'Reporte Link Page',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id, rolesUser.COMPANY_USER_ROL.id],
      onlyClientWithLinkpage: true,
    }
  },
]

export default routes