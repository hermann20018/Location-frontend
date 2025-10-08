<template>
<h1 class="text-center">Ajout d'un décompteur</h1>
<form @submit.prevent="submitForm" class="card bg-transparent border-0 shadow-sm p-4 mx-auto" style="max-width: 500px;">
<div class="mb-3">
  <label class="col-sm-2 col-form-label">Id-Compteur:</label>
<div class="col-sm-12">
     <select class="form-select" v-model="compteurId" required>
        <option value="" disabled>Choisir un compteur</option>
        <option v-for="compteur in compteurs" :key="compteur.id" :value="compteur.id">
            {{ compteur.nomProprietaire }}
        </option>
    </select>
</div>
</div>
<div class="mb-3">
  <label class="col-sm-2 col-form-label">Id-Locataire:</label>
<div class="col-sm-12">
     <select class="form-select" v-model="locataireId" required>
        <option value="" disabled>Choisir un locataire</option>
        <option v-for="locataire in locataires" :key="locataire.id" :value="locataire.id">
            {{ locataire.nom }} {{ locataire.prenom}}
        </option>
    </select>
</div>
</div>
<div class="mb-3">
  <label class="col-sm-2 col-form-label">Numéro-Décompteur:</label>
<div class="col-sm-12">
    <input v-model="numDecompteur" type="text" class="form-control" @input="numDecompteur = numDecompteur.replace(/[^0-9]/g, '')" required>
</div>
</div>
<div class="col-sm-12">
 <button class="btn btn-primary w-100">Valider</button>
</div>
</form>
</template>

<script setup lang="ts">
import {ref, onMounted } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import Swal from "sweetalert2";
import axiosInstance from "@/axiosInstance";

const router= useRouter();
const numDecompteur=ref("");
const compteurId= ref("");
const compteurs= ref([]);
const locataireId= ref("");
const locataires= ref([]);


onMounted(async ()  =>{
    try{
       
        const res= await axiosInstance.get("http://localhost:3000/compteurs");
        compteurs.value= res.data;
    }catch(err){
        console.error("Erreur lors de la récupération des consommations:", err)
    }
});


onMounted(async ()  =>{
    try{
       
        const res= await axiosInstance.get("http://localhost:3000/locataires");
        locataires.value= res.data;
    }catch(err){
        console.error("Erreur lors de la récupération des locataires:", err)
    }
});

const submitForm= async () =>{
    try{
        const token = localStorage.getItem("token");
        const res= await axios.post("http://localhost:3000/decompteurs", {
            compteurId: compteurId.value,
            locataireId: locataireId.value,
            numDecompteur: numDecompteur.value
        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
         Swal.fire({
            title: "Décompteur ajouté avec succès",
            icon: "success",
            draggable: true,
            confirmButtonText: "OK",
            timer: 1500
        }).then(() => {
            router.push("/decompteur")
        });
        compteurId.value="";
        locataireId.value="";
        numDecompteur.value="";
    }catch{
         Swal.fire({
            icon: "error",
            title: "Une erreur est survenue",
            text: " Décompteur non soumis!",
            confirmButtonText: "OK"
         }).then(() => {
            router.push("/decompteur")
         })
    }
};
</script>

<style>
</style>