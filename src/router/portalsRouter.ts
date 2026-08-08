import { RouteRecordRaw } from 'vue-router'

// views
import ListPortals from '../views/admin/portals/ListPortals.vue'
import CreatePortal from '../views/admin/portals/CreatePortal.vue'
import EditPortal from '../views/admin/portals/EditPortal.vue'

// constants
import rolesUser from '../constants/rolesUser'

const routes: RouteRecordRaw[] = [
  {
    path: 'portals',
    component: ListPortals,
    name: 'portals.list',
    meta: {
      title: 'Portales Cutivos',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id]
    }
  },
  {
    path: 'portals/create',
    component: CreatePortal,
    name: 'portals.create',
    meta: {
      title: 'Crear Portal Cutivo',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id]
    }
  },
  {
    path: 'portals/edit/:id',
    component: EditPortal,
    name: 'portals.edit',
    meta: {
      title: 'Editar Portal Cutivo',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id]
    }
  },
]

export default routes