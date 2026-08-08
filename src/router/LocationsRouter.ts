import { RouteRecordRaw } from 'vue-router'

// views
import ListLocations from '../views/admin/locations/ListLocations.vue'

// constants
import rolesUser from '../constants/rolesUser'

const routes: RouteRecordRaw[] = [
  {
    path: 'locations',
    component: ListLocations,
    name: 'locations.list',
    meta: {
      title: 'Localidades',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id]
    }
  }
]

export default routes