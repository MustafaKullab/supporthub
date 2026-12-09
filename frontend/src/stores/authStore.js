import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as authService from '@/services/authService'

export const useAuthStore = defineStore('auth', () => {
  // state
  const user = ref(null)
  const initialized = ref(false)
  const isAdmin = ref(false)

  // getters => computed

  // actions => functions
  const login = async (email, password) => {
    user.value = await authService.login(email, password)
    isAdmin.value = user.value.role === 'admin'
  }

  const initializeAuth = async () => {
    if (initialized.value) return

    try {
      user.value = await authService.refreshSession()
      isAdmin.value = user.value.role === 'admin'
    } catch {
      user.value = null
      isAdmin.value = false
    } finally {
      initialized.value = true
    }
  }

  const clearSession = () => {
    user.value = null
    initialized.value = true
    isAdmin.value = false
  }

  const logout = async () => {
    await authService.logout()
    clearSession()
  }

  return { user, initialized, isAdmin, login, initializeAuth, clearSession, logout }
})
