import axios from 'axios'
export default {
  async post(path, body) {
    // For now, simulate a successful login response based on role in body
    if (path === '/login') {
      const role = body.role || ''
      // simple mocked user
      const user = { id: 1, email: body.email, role }
      return {
        data: {
          token: 'mock-token',
          user,
        },
      }
    }

    throw new Error('Not implemented')
  },
  axiosInstance: axios.create({ baseURL: 'http://127.0.0.1:8000/api', 
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})
}
