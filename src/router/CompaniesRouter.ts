import { RouteRecordRaw } from 'vue-router'

// views
import ListCompanies from '../views/admin/companies/ListCompanies.vue'
import PoliciesAndProvacy from '../views/admin/companies/EditPolicyAndPrivacy.vue'

// constants
import rolesUser from '../constants/rolesUser'

const routes: RouteRecordRaw[] = [
  {
    path: 'companies',
    component: ListCompanies,
    name: 'companies.list',
    meta: {
      title: 'Clientes',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id]
    }
  },
  {
    path: 'policies-and-privacy',
    component: PoliciesAndProvacy,
    name: 'companies.policies',
    meta: {
      title: 'Políticas y privacidad',
      requierdAuth: true,
      roles: [rolesUser.ADMIN_ROL.id, rolesUser.COMPANY_ADMIN_ROL.id]
    }
  },
]

export default routes