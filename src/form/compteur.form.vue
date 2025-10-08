<template>
    <!-- <h1 class="text-center">Ajoutez-un Compteur</h1><br> -->
  <div class="login-container d-flex justify-content-center align-items-center vh-100">
    <form @submit.prevent="submitForm" class="card shadow-lg p-4 border-0 rounded-1 login-card text-center">
        <h2 class="mb-4 fw-bold">Ajoutez un compteur</h2>
        <div class="mb-3 text-start">
         <label class="form-label fw-semibold">Numéro-Compteur :</label>
         <input v-model="numCompteur" type="text" class="form-control form-control-lg rounded-0" maxlength="14" minlength="14" @input="numCompteur = numCompteur.replace(/[^0-9]/g, '')"  required>
        </div>
<div class="d-flex mt-3">
 <button class="btn w-100 rounded-0">Valider</button>
</div>
 </form>
</div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Swal from "sweetalert2";
import {useRoute, useRouter} from "vue-router";
import axiosInstance from "@/axiosInstance";


const route= useRoute();
const router= useRouter();
const nomProprietaire= ref("");
const numCompteur= ref("");

const submitForm= async () =>{
    try{
       
        const res= await axiosInstance.post("http://localhost:3000/compteurs", {
            numCompteur: numCompteur.value
        });
        Swal.fire({
            
            title: "Compteur crée avec succès",
            icon: "success",
            draggable: true,
            confirmButtonText: "OK",
            timer: 1500
        }).then(() => {
            router.push("/listecompteur")
        });
        console.log("Compteur ajouté avec succès:", res.data);
        nomProprietaire.value="";
        numCompteur.value="";
    }catch(err){
        console.error("Erreur API COMPTEUR:", err)
    }
}

</script>

<style>
h2{
    text-decoration: underline;
}
.btn{
  color: white;
  background-color: #1abc9c;
  text-decoration: none;
  font-size: 1.5rem;
}
.btn:hover{
    text-decoration: none;
    background-color: #1abc9c;
    color: white;
}

.login-card {
  max-width: 500px;
  width: 100%;
  background: #fff;
}
</style>