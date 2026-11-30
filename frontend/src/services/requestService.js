import api from '@/api/api'

export const createRequest = async (title, description, priority) => {
  const response = await api.post('/requests', { title, description, priority })

  return response?.data
}
