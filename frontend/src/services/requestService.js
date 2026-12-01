import api from '@/api/api'

export const createRequest = async (title, description, priority) => {
  const response = await api.post('/requests', { title, description, priority })

  return response?.data
}

export const getMyRequests = async () => {
  const response = await api.get('/requests/my')

  return response?.data?.data?.requests
}
