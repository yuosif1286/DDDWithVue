import { defineStore } from 'pinia';
import { useUserQueries } from './userQueries';

export const useUserCommands = defineStore('userCommands', () => {
  // Example: createUser command
  const createUser = async (userData: { name: string; email: string }) => {
    // Normally, call userService.createUser(userData) and update queries
    useUserQueries().addUser({ ...userData, id: Date.now() })
  }
  const removeUser = async (id: number) => {
    useUserQueries().removeUser(id)
  }
  const updateUser = async (user: { id: number; name: string; email: string }) => {
    useUserQueries().updateUser(user)
  }
  return { createUser, removeUser, updateUser }
})
