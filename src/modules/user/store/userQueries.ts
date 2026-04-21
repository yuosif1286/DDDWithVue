import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface User {
  id: number
  name: string
  email: string
}

export const useUserQueries = defineStore('userQueries', () => {
  const users = ref<User[]>([])

  // Initialize with mock data if empty
  function initMock() {
    if (users.value.length === 0) {
      users.value = [
        { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
        { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
        { id: 3, name: 'Carol Davis', email: 'carol@example.com' },
      ]
    }
  }

  function addUser(user: User) {
    users.value.push(user)
  }

  function updateUser(updated: User) {
    const idx = users.value.findIndex(u => u.id === updated.id)
    if (idx !== -1) users.value.splice(idx, 1, updated)
  }

  function removeUser(id: number) {
    users.value = users.value.filter(u => u.id !== id)
  }

  function getUserById(id: number) {
    return users.value.find(u => u.id === id)
  }

  return { users, initMock, addUser, updateUser, removeUser, getUserById }
})
