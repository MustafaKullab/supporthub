import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'Login',
      path: '/auth/login',
      component: () => import('@/views/LoginPage.vue'),
      meta: { guestOnly: true },
    },
    {
      name: 'Signup',
      path: '/auth/signup',
      component: () => import('@/views/SignupPage.vue'),
      meta: { guestOnly: true },
    },
    {
      name: 'VerifyAccount',
      path: '/auth/verify-account/:employeeId',
      component: () => import('@/views/VerifyAccount.vue'),
      meta: { guestOnly: true },
    },
    {
      name: 'ForgotPassword',
      path: '/auth/forgot-password',
      component: () => import('@/views/ForgotPassword.vue'),
      meta: { guestOnly: true },
    },
    {
      name: 'ResetPassword',
      path: '/auth/reset-password',
      component: () => import('@/views/ResetPassword.vue'),
      meta: { guestOnly: true },
    },
    {
      name: 'HomePage',
      path: '/',
      component: () => import('@/views/HomePage.vue'),
      meta: { requiresAuth: true },
    },
    {
      name: 'CreateRequest',
      path: '/create-request',
      component: () => import('@/views/CreateRequestPage.vue'),
      meta: { requiresAuth: true },
    },
    {
      name: 'MyRequestsPage',
      path: '/myRequests-page',
      component: () => import('@/views/MyRequestsPage.vue'),
      meta: { requiresAuth: true },
    },
    {
      name: 'RequestDetails',
      path: '/request-details/:requestId',
      component: () => import('@/views/RequestDatails.vue'),
      meta: { requiresAuth: true },
    },
    {
      name: 'AdminRequests',
      path: '/admin/requests',
      component: () => import('@/views/AdminRequestsPage.vue'),
      meta: { requiresAuth: true, requiresAdmin: true },
    },
    {
      name: 'RequestDetailsAdmin',
      path: '/admin/requestDetails/:requestId',
      component: () => import('@/views/RequestDetailsAdmin.vue'),
      meta: { requiresAuth: true, requiresAdmin: true },
    },
  ],
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore()

  // التأكد من حالة الجلسة قبل التنقل
  await authStore.initializeAuth()

  // صفحة محمية والمستخدم غير مسجل
  if (to.meta.requiresAuth && !authStore.user) {
    return { name: 'Login' }
  }

  if (to.meta.requiresAuth && !to.meta.requiresAdmin && authStore.user && authStore.isAdmin) {
    return { name: 'AdminRequests' }
  }

  // موظف يحاول الدخول لصفحة الادارة
  if (to.meta.requiresAdmin && authStore.user && !authStore.isAdmin) {
    return { name: 'HomePage' }
  }

  // صفحة للضيوف والمستخدم مسجل
  if (to.meta.guestOnly && authStore.user && !authStore.isAdmin) {
    return { name: 'HomePage' }
  }

  if (to.meta.guestOnly && authStore.user && authStore.isAdmin) {
    return { name: 'AdminRequests' }
  }
})

export default router
