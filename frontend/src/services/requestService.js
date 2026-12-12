import api from '@/api/api'

export const createRequest = async (title, description, priority) => {
  const response = await api.post('/requests', { title, description, priority })

  return response?.data
}

export const getMyRequests = async (page, limit) => {
  const response = await api.get('/requests/my', { params: { page, limit } })

  return response?.data?.data
}

export const getRequest = async (requestId) => {
  const response = await api.get(`/requests/${requestId}`)

  return response?.data?.data
}

export const getRequestsAdmin = async (page) => {
  const response = await api.get('/requests', { params: { page } })
  return response?.data?.data
}

export const updateStatus = async (requestId, status) => {
  const response = await api.patch(`/requests/${requestId}/status`, { status })

  return response?.data?.data
}

export const getRequestsSummary = async () => {
  const response = await api.get('/requests/my/summary')
  return response?.data?.data
}
