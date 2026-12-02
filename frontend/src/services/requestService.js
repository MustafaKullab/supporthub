import api from '@/api/api'

export const createRequest = async (title, description, priority) => {
  const response = await api.post('/requests', { title, description, priority })

  return response?.data
}

export const getMyRequests = async (page, limit) => {
  const response = await api.get('/requests/my', { params: { page, limit } })

  return response?.data?.data
}
