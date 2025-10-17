import { createRouter, createWebHistory } from 'vue-router'

// Import all dashboard views
import LoginView from '../views/LoginView.vue'
import EmployeeDashboard from '../views/EmployeeView.vue'
import ManagerDashboard from '../views/ManagerView.vue'
import HRDashboard from '../views/HrView.vue'
import CEODashboard from '../views/CEOView.vue'
import AdminDashboard from '../views/AdminView.vue'

const routes = [
  { path: '/', name: 'login', component: LoginView, meta:{hideNavbar:true} },
  {
    path: '/employee',
    name: 'employee',
    component: EmployeeDashboard,
    meta: { requiresAuth: true, roles: ['employee'] },
  },
  {
    path: '/manager',
    name: 'manager',
    component: ManagerDashboard,
    meta: { requiresAuth: true, roles: ['manager', 'line_manager'] },
  },
  {
    path: '/hr',
    name: 'hr',
    component: HRDashboard,
    meta: { requiresAuth: true, roles: ['hr'] },
  },
  {
    path: '/ceo',
    name: 'ceo',
    component: CEODashboard,
    meta: { requiresAuth: true, roles: ['ceo'] },
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminDashboard,
    meta: { requiresAuth: true, roles: ['admin'] },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation Guard for Role Protection
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  if (to.meta.requiresAuth && !token) {
    return next('/')
  }

  if (to.meta.roles && !to.meta.roles.includes(user.role)) {
    alert('Access denied: You are not authorized to view this page.')
    return next('/')
  }

  next()
})

export default router
