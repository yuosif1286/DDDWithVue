import modulesConfig from '@/modules/modules.config.json'

const baseNav = [
  {
    title: 'Home',
    to: { name: 'root' },
    icon: { icon: 'tabler-smart-home' },
  },
  {
    title: 'Second page',
    to: { name: 'second-page' },
    icon: { icon: 'tabler-file' },
  },
]

// Module-driven nav entries
const userNav = [
  {
    title: 'Users',
    to: { name: 'user-list' },
    icon: { icon: 'tabler-users' },
  },
]

export default [
  ...baseNav,
  ...(modulesConfig?.user ? userNav : []),
]
