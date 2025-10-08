<template> 
<div class="login-container d-flex justify-content-center align-items-center vh-100">
<form @submit.prevent="submitForm" class="card shadow-lg p-4 border-0 rounded-1 login-card text-center">
 <h2 class="mb-4 fw-bold"><i class="bi bi-people-fill"></i> Inscrivez-vous</h2><br>
<div class="mb-3 text-start">
    <label class="form-label fw-semibold">Nom Propriétaire:</label>
    <div class="col-sm-12">
      <input v-model="nomProprietaire" type="nomproprietaire" class="form-control form-control-lg rounded-0" required>
    </div>
  </div>
  <div class="mb-3 text-start">
    <label class="form-label fw-semibold">Email:</label>
    <div class="col-sm-12">
      <input v-model="email" type="email" class="form-control form-control-lg rounded-0" id="email" name="email"  placeholder="email@example.com" required>
    </div>
  </div>
  <div class="mb-3 text-start">
    <label class="form-label fw-semibold"> Mot de Passe:</label>
    <div class="col-sm-12">
      <input v-model="password" type="password" class="form-control form-control-lg rounded-0" placeholder="Password" required>
    </div>
  </div>

  <div class="d-flex gap-2 mt-3">
        <button type="submit"  class="btn w-50 py-2 fw-semibold rounded-0">S'inscrire</button>
         <RouterLink to="/login" class="mon-bouton w-50 py-2 fw-semibold">Se connecter</RouterLink>    
        </div>
</form>
</div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import axios from "axios"; 
import Swal from "sweetalert2";
import {useRoute, useRouter} from "vue-router";

const router= useRouter();
const nomProprietaire= ref("");
const email= ref("");
const password= ref("");


const submitForm= async () => {
    try{
        const res= await axios.post("http://localhost:3000/users/register", {
            nomProprietaire: nomProprietaire.value,
            email: email.value,
            password: password.value,
        });
        Swal.fire({
            title: "Utilisateur crée avec succès",
            icon: "success",
            draggable: true,
            confirmButtonText: "OK",
            timer: 1500
        }).then(() => {
            router.push("/login")
        });
        console.log("Utilisateur créé avec succès:", res.data);
        nomProprietaire.value="";
        email.value="";
        password.value="";
        
    }catch(err){
        console.error("Erreur API USER")
        // Vérifie si c'est une erreur de duplication
    if (err.response && err.response.data && err.response.data.message) {
      Swal.fire({
        title: "Erreur",
        text: err.response.data.message,
        icon: "error",
        confirmButtonText: "OK",
      });
    } else {
      Swal.fire({
        title: "Erreur",
        text: "Une erreur est survenue lors de l'inscription.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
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
  font-size: 1.5rem;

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
}
</style>