import { RouteRecordRaw } from 'vue-router'

// views
import AuthLayout from '../views/layouts/AuthLayout.vue'
import LoginView from '../views/auth/Login.vue'
import ForgotPassword from '../views/auth/forgotPassword.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/auth',
    component: AuthLayout,
    redirect: '/auth/login',
    children: [
      {
        path: 'login',
        name: 'auth.login',
        component: LoginView
      },
      {
        path: 'forgot-password',
        name: 'auth.forgot-password',
        component: ForgotPassword
      }
    ]
  },
]

export default routes