import axios from 'axios'

export const api = axios.create({
  baseURL: process.env.API_BASE_URL || undefined,
  timeout: 10_000
})

export default api
