<template>
  <br>
  <div>
    <h1 class v-if="user">Bienvenue {{ user.nomProprietaire }}</h1>
    <h1 v-else>Bienvenue</h1>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface User {
  id: number;
  nomProprietaire: string;
  email: string;
  role: string;
}

const user = ref<User | null>(null);

onMounted(() => {
  // Récupérer l'utilisateur depuis le localStorage
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    user.value = JSON.parse(storedUser);
  }
});
</script>
