
import api from './api'

export const loginUser = async (username, password) => {
  const response = await api.post('token/', {
    username,
    password,
  })

  const { access, refresh } = response.data

  localStorage.setItem('access_token', access)
  localStorage.setItem('refresh_token', refresh)

  return response.data
}

export const getUserProfile = async () => {
  const response = await api.get('profile/')
  return response.data
}

export const logoutUser = () => {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
}