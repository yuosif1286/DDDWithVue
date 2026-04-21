<template>
  <div>
    <h2>User Profile</h2>
    <div v-if="user">
      <p><strong>Name:</strong> {{ user.name }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
    </div>
    <div v-else>
      <p>No user found.</p>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUserQueries } from '../store/userQueries'

const route = useRoute()
const userStore = useUserQueries()
const userId = computed(() => Number((route.params as any).id))
const user = computed(() => userStore.getUserById(userId.value))
</script>
