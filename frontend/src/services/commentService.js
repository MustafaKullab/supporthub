import api from '@/api/api'

export const getComments = async (requestId) => {
  const response = await api.get(`/requests/${requestId}/comments`)

  return response?.data?.data
}

export const createComment = async (requestId, body) => {
  const response = await api.post(`/requests/${requestId}/comments`, { body })

  return response?.data?.data
}
