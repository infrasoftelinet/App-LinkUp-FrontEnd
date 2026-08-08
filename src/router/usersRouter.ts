import { RouteRecordRaw } from 'vue-router'

// views
import ListUsers from '../views/admin/users/ListUsers.vue'

// constants
import rolesUser from '../constants/rolesUser'

const routes: RouteRecordRaw[] = [
  {
    path: 'users',
    component: ListUsers,
    name: 'users.list',
    meta: {
      title: 'Usuarios',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id]
    }
  },
]

export default routes