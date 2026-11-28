import api from '@/api/api'

export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password })

  return response?.data?.data?.user
}

export const signup = async (formData) => {
  const response = await api.post('/auth/signup', formData)

  return response?.data?.data?.user
}

export const verifyAcc = async (email, code) => {
  const response = await api.post('/auth/verify', { email, code })

  return response?.data?.success
}

export const resendCodeSrv = async (email) => {
  const response = await api.post('/auth/resend-verification', { email })

  return response?.data?.success
}

export const forgotPassword = async (email) => {
  const response = await api.post('/auth/forgot-password', { email })

  return response?.data
}

export const resetPassword = async (email, code, newPassword) => {
  const response = await api.post('/auth/reset-password', { email, code, newPassword })

  return response?.data
}

export const refreshSession = async () => {
  const response = await api.post('/auth/refresh')

  return response?.data?.data?.user
}

export const logout = async () => {
  await api.post('/auth/logout')
}
