// In a real app, this would make HTTP requests
import type { User } from '../store/userQueries'

export async function fetchUsers(): Promise<User[]> {
  // Simulate call
  return [
    { id: 1, name: 'Alice', email: 'alice@email.com' },
    { id: 2, name: 'Bob', email: 'bob@email.com' },
  ]
}
