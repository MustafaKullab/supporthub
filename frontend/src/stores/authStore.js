import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as authService from '@/services/authService'

export const useAuthStore = defineStore('auth', () => {
  // state
  const user = ref(null)
  const initialized = ref(false)

  // getters => computed

  // actions => functions
  const login = async (email, password) => {
    user.value = await authService.login(email, password)
  }

  const initializeAuth = async () => {
    if (initialized.value) return

    try {
      user.value = await authService.refreshSession()
    } catch {
      user.value = null
    } finally {
      initialized.value = true
    }
  }

  const clearSession = () => {
    user.value = null
    initialized.value = true
  }

  const logout = async () => {
    await authService.logout()
    clearSession()
  }

  return { user, initialized, login, initializeAuth, clearSession, logout }
})
