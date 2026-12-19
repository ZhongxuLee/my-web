import { defineStore } from 'pinia'
import { ref } from 'vue'
import { request } from '@/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const isLoggedIn = ref(!!token.value)

  async function login(username: string, password: string) {
    const data = await request<{ token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    })
    token.value = data.token
    localStorage.setItem('token', data.token)
    isLoggedIn.value = true
  }

  function logout() {
    token.value = null
    localStorage.removeItem('token')
    isLoggedIn.value = false
  }

  return { token, isLoggedIn, login, logout }
})
