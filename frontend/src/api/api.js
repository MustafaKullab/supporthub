import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
})

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config

    const url = originalRequest?.url || ''

    // طلبات المصادقة العامة لا تحتاج محاولة تجديد
    const excludedRoutes = [
      '/auth/login',
      '/auth/signup',
      '/auth/verify',
      '/auth/resend-verification',
      '/auth/forgot-password',
      '/auth/reset-password',
      '/auth/refresh',
      '/auth/logout',
    ]

    const isExcluded = excludedRoutes.some((route) => url.includes(route))

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      isExcluded
    ) {
      return Promise.reject(error)
    }

    originalRequest._retry = true

    try {
      // محاولة تجديد Access Token
      await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/refresh`,
        {},
        { withCredentials: true },
      )
    } catch (refreshError) {
      // هل السيرفر أكد أن جلسة التجديد غير صالحة؟
      const status = refreshError.response?.status

      if (status === 401 || status === 403) {
        const { useAuthStore } = await import('@/stores/authStore')
        const { default: router } = await import('@/router')

        const authStore = useAuthStore()

        // Pinia حذف المستخدم من
        authStore.clearSession()

        // تحويله لتسجيل الدخول إذا كان داخل صفحة محمية
        if (router.currentRoute.value.meta.requiresAuth) {
          await router.replace({ name: 'Login' })
        }
      }

      return Promise.reject(refreshError)
    }
    // إعادة الطلب الأصلي بعد نجاح التجديد
    return api(originalRequest)
  },
)

export default api
