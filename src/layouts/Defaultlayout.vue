<template>

    <div class="layout">

      <nav class="navbar navbar-expand-lg navbar-light fixed-top navbar-custom" v-if="connected">
     <div class="container-fluid">
    <div class="d-flex align-items-center ms-auto"> 
      <!-- Cercle avec l’icône -->
      <div class="dropdown">
        <a class="d-flex align-items-center text-decoration-none dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
          <div class="rounded-circle text-white d-flex justify-content-center align-items-center" 
            style="height: 40px; width: 40px; background-color: #1abc9c;">
            <i class="bi bi-person"></i>
          </div>
          <span class="ms-2 fw-bold fs-6 text-dark">
            {{ user?.nomProprietaire }}
          </span>
        </a>
        
        <!-- Menu déroulant -->
        <ul class="dropdown-menu dropdown-menu-end">
          <li><a class="dropdown-item text-center" href="#">Profil</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><a @click="logout" class="dropdown-item text-center" href="#">Déconnexion <i class="bi bi-box-arrow-right"></i></a></li>
        </ul>
      </div>
    </div>
  </div>
</nav>


    <!-- Sidebar -->
    <div class="sidebar" v-if="connected">
      
      <template v-if="connected">
        <RouterLink to="/accueil" class="link-class">Accueil</RouterLink>
        <RouterLink to="/listecompteur" class="link-class">Compteur</RouterLink>
        <RouterLink to="/listelocataire" class="link-class">Locataire</RouterLink>
        <RouterLink to="/listeconsommation" class="link-class">Consommation</RouterLink>
        <RouterLink to="/listefacture" class="link-class">Facture</RouterLink>
        <!-- <button @click="logout" class="link-class btn-logout">Logout</button> -->
      </template>
      <!-- <RouterLink  v-if="!connected"to="/login" class="link-class">Login</RouterLink> -->

    </div>

    <!-- Contenu principal -->
    <div class="content">
      <RouterView/>
    </div>
  </div>

</template>
<script setup lang="ts">
import { isAuthenticated } from "@/utils/auth";
import { computed } from "vue";
import { ref, onMounted } from 'vue';

import { useRouter } from "vue-router";
import { setToken } from "@/utils/auth";

const connected = computed(() => isAuthenticated());
const router = useRouter();

const logout = () => {
  setToken(null);
  router.push("/login");
};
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

<style>
/* Layout général */
.layout {
  display: flex;
  min-height: 100vh;
}

/* Sidebar */
.sidebar {
  width: 220px;
  background-color: #2c3e50;
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  box-shadow: 2px 0 8px rgba(0,0,0,0.1);
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
}

/* Contenu décalé à droite de la sidebar */
.content {
  flex: 1;
  margin-left: 220px;
  padding: 2rem;
}

/* Liens */
.link-class {
  display:block;
  padding: 10px 15px;
  background-color: #34495e;
  color: white;
  text-decoration: none;
  font-weight: 400;
  font-size: 1.5rem;
  border-radius: 5px;
  text-align: center;
 
}

.link-class:hover {
  /* color: black; */
  text-decoration: underline;
  background-color: #1abc9c;
}

/* Quand un lien correspond à la route */
.router-link-active {
  color: white;
  font-weight: bold;
  text-decoration: underline;
  background-color: #1abc9c;
}

/* Pour forcer le lien "exact" (ex: /accueil ne doit pas aussi activer /accueil/souspage) */
.router-link-exact-active {
  color: white;
  font-weight: bold;
  text-decoration: underline;
  background-color: #1abc9c;
  
}
.btn-logout {
  border: none;
  text-align: center;
}
</style>
