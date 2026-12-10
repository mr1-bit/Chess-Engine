import axios from 'axios'

const api = axios.create()

api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error)
)

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      localStorage.removeItem('token')
      window.dispatchEvent(new Event('storage'))
      const currentPath = window.location.hash.slice(1).split('?')[0].toLowerCase()
      if (currentPath === '/profile' || currentPath === '/admin') {
        window.location.hash = '#/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api
