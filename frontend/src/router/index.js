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
      name: 'HomePage',
      path: '/',
      component: () => import('@/views/HomePage.vue'),
      meta: { requiresAuth: true },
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
  ],
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore()

  // التأكد من حالة الجلسة قبل التنقل
  await authStore.initializeAuth()

  console.log('Going to:', to.name)
  console.log('Initialized:', authStore.initialized)
  console.log('User:', authStore.user)

  // صفحة محمية والمستخدم غير مسجل
  if (to.meta.requiresAuth && !authStore.user) {
    return { name: 'Login' }
  }

  // صفحة للضيوف والمستخدم مسجل
  if (to.meta.guestOnly && authStore.user) {
    return { name: 'HomePage' }
  }
})

export default router
