<template>
  <div class="login-container d-flex justify-content-center align-items-center vh-100">
    <form @submit.prevent="submitLogin" 
          class="card shadow-lg p-4 border-0 rounded-1 login-card text-center">
      
      <h2 class="mb-4 fw-bold"><i class="bi bi-person-fill"></i>Connectez-vous à votre compte</h2>
      
      <div class="mb-3 text-start">
        <label for="email" class="form-label fw-semibold">Email:</label>
        <input type="email" v-model="email" class="form-control form-control-lg rounded-0" id="email" placeholder="email@example.com" required>
      </div>
      
      <div class="mb-3 text-start">
        <label for="password" class="form-label fw-semibold">Mot de passe:</label>
        <input type="password" v-model="password" class="form-control form-control-lg rounded-0" id="password" placeholder="Password" required >
      </div>
      
      <div class="d-flex gap-2 mt-3">
        <button type="submit" class="btn w-50 py-2 fw-semibold rounded-0">Se connecter</button>
        <RouterLink to="/register" class="mon-bouton w-50 py-2 fw-semibold">S'inscrire</RouterLink>    
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import {ref} from "vue"
import axios from "axios";
import Swal from "sweetalert2";
import { useRouter } from "vue-router";
import { setToken } from "@/utils/auth";


const router= useRouter();
const email= ref("");
const password= ref("");

const submitLogin= async () => {
  try{
    const res= await axios.post("http://localhost:3000/users/login", {
      email: email.value,
      password: password.value,

    });
    Swal.fire({
      title: "Connexion réussie",
      icon: "success",
      timer: 1500,
      showConfirmButton: true
    });
    // Stocker les infos de l'utilisateur
    setToken(res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
    router.push("/accueil");
  }catch(err: any) {
     Swal.fire({
      title: "Erreur",
      text: err.response?.data?.message || "Erreur lors de la connexion",
      icon: "error",
      confirmButtonText: "OK",
    });
  }
}
</script>

<style scoped>
/* .login-container{

} */
.login-card {
  max-width: 500px;
  width: 100%;
  background: #fff;
}
.btn{
  color: white;
  background-color: #1abc9c;
  text-decoration: none;

}
.mon-bouton{
  color: white;
  background-color: #34495e;
  text-decoration: none;
  font-size: 1.5rem;

}

h2 {
  font-size: 1.5rem;
  text-decoration: none;
  color: black;
  font-size: 1.5rem;

}
</style>