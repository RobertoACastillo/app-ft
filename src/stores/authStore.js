import { defineStore } from 'pinia'
import api from '@/services/api'
import router from '@/router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null,
    user: null
  }),
  
  persist: true,

  getters: {
    isAuthenticated: (state) => !!state.token,

    isAdmin: (state) => {
      return state.user?.roles?.some(role => role.name === 'ADMIN')
    },

    isVendedor: (state) => {
      return state.user?.roles?.some(role => role.name === 'VENDEDOR')
    },

    isCliente: (state) => {
      return state.user?.roles?.some(role => role.name === 'CLIENTE')
    }
  },

  actions: {

    async login(credentials) {
      const { data } = await api.post('/auth/login', credentials)
      console.log(data.access_token)
      console.log(this.token)

      this.token = data.access_token
      this.user = data.user

      if (this.isAdmin || this.isVendedor) {
        router.push('/admin/dashboard')
      } else {
        router.push('/')
      }
    },

    async register(payload) {
      const { data } = await api.post('/auth/register', payload)

      this.token = data.access_token
      this.user = data.user

      router.push('/')
    },

    async logout() {
  try {
    await api.post('/auth/logout')
  } catch (error) {
    console.log('Logout error:', error)
  }
  

  this.token = null
  this.user = null
  router.push('/')
}
  }

})

