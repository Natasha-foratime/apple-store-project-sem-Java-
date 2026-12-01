import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:1452/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api