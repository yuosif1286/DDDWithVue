<template>
    <div>
      <VCard>
        <VCardTitle>
          Users
          <VSpacer />
          <VBtn color="primary" @click="openNew">Add User</VBtn>
        </VCardTitle>

        <VCardText>
          <VDataTable :items="users" :headers="headers" item-key="id">
            <template #item.actions="{ item }">
                <div style="display: flex;align-items: center;gap: 8px;">
                  <VBtn small color="primary" variant="flat" @click="openEdit(item)">Edit</VBtn>
                  <VBtn small color="error" variant="flat" @click="confirmDelete(item.id)">Delete</VBtn>
                </div>
            </template>
          </VDataTable>
        </VCardText>
      </VCard>

      <VDialog v-model:model-value="dialog" max-width="500">
        <VCard>
          <VCardTitle>{{ editMode ? 'Edit User' : 'Add User' }}</VCardTitle>
          <VCardText>
            <VTextField v-model="form.name" label="Name" />
            <VTextField v-model="form.email" label="Email" />
          </VCardText>
          <VCardActions>
            <VSpacer />
            <VBtn text @click="close">Cancel</VBtn>
            <VBtn color="primary" @click="save">Save</VBtn>
          </VCardActions>
        </VCard>
      </VDialog>
    </div>
  </template>

  <script setup lang="ts">
  import { getCurrentInstance, onMounted, reactive, ref } from 'vue'
import { useUserCommands } from '../store/userCommands'
import { useUserQueries } from '../store/userQueries'

  const userStore = useUserQueries()
  const cmds = useUserCommands()

  const router = (getCurrentInstance()?.proxy as any)?.$router

  const users = userStore.users

  onMounted(() => userStore.initMock())

  const dialog = ref(false)
  const editMode = ref(false)
  const form = reactive({ id: 0, name: '', email: '' })

  const headers = [
    { title: 'ID', key: 'id' },
    { title: 'Name', key: 'name' },
    { title: 'Email', key: 'email' },
    { title: 'Actions', key: 'actions' },
  ]

  function openNew() {
    editMode.value = false
    form.id = Date.now()
    form.name = ''
    form.email = ''
    dialog.value = true
  }

  function openEdit(item: { id: number; name: string; email: string }) {
    router.push({ path: `/user/${item.id}` })
  }

  function close() {
    dialog.value = false
  }

  function save() {
    if (!form.name || !form.email) return
    if (editMode.value) {
      cmds.updateUser({ id: form.id, name: form.name, email: form.email })
    } else {
      cmds.createUser({ name: form.name, email: form.email })
    }
    dialog.value = false
  }

  function confirmDelete(id: number) {
    if (confirm('Delete user?')) cmds.removeUser(id)
  }
  </script>
