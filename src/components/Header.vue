<template>
  <header class="nav-header">
    <h1>Kanban Issue Tracker</h1>

    <nav aria-label="Main navigation">
      <button type="button" @click="logout">Logout</button>
    </nav>
  </header>
</template>

<script setup lang="ts">
    import { useAuthStore } from '../stores/auth';
    import { useRouter } from 'vue-router';

    const router = useRouter()
    const auth = useAuthStore()

    function logout() {
        auth.logout()
        router.push({ name: 'login' })
    }
</script>
