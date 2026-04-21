// Entry point for user module
import * as userService from './services/userService'
import { useUserCommands } from './store/userCommands'
import { type User, useUserQueries } from './store/userQueries'

export const userModule = {
  key: 'user',
  commandsStore: useUserCommands,
  queriesStore: useUserQueries,
  service: userService,
}

export type { User }
