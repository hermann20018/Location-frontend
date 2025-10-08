<template>
 <div class="login-container d-flex justify-content-center align-items-center vh-100">
<form @submit.prevent="submitForm" class="card shadow-lg p-4 border-0 rounded-1 login-card text-center">
<h2 class="text-center">Modifier un compteur</h2>
<div class="mb-3 text-start" >
    <label class="form-label fw-semibold">Numéro Compteur:</label>
    <input v-model="numCompteur" type="text" class="form-control form-control-lg rounded-0" @input="numCompteur = numCompteur.replace(/[^0-9]/g, '')" required>
</div>
<div class="col-sm-12">
 <button class="btn w-100 rounded-0">Modifier</button>
</div>
</form>
</div>
</template>

<script setup lang="ts">
import {ref, onMounted} from "vue";
import {useRoute, useRouter} from "vue-router";
import Swal  from "sweetalert2";
import axiosInstance from "@/axiosInstance";
const route = useRoute();
const router= useRouter();

const compteurId= Number(route.params.id);

const numCompteur= ref("");

const fetchCompteur= async () => {
    try{
       
        const res= await axiosInstance.get(`http://localhost:3000/compteurs/${compteurId}`);
        const compteur = res.data;
        numCompteur.value = compteur.numCompteur;
    } catch(err) {
        console.error("Erreur lors du chargement des informations du compteur:", err)
    }

 };

 const submitForm = async () => {
  try {
    await axiosInstance.put(`http://localhost:3000/compteurs/${compteurId}`, {
     numCompteur: numCompteur.value,
      
    });

     Swal.fire({
            title: "Compteur Modifié avec succès",
            icon: "success",
            draggable: true,
            confirmButtonText: "OK",
            timer: 1500
        }).then(() => {
            router.push("/listecompteur")
        });
  } catch (err) {
    console.error("Erreur lors de la modification:", err);
  }
};

onMounted(() =>{
    fetchCompteur();
})
</script>

<style>
h2{
    text-decoration: none;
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