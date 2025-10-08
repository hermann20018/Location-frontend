<template>
  <div class="login-container d-flex justify-content-center align-items-center vh-100">
<form @submit.prevent="submitForm" class="card shadow-lg p-4 border-0 rounded-1 login-card text-center">
<h2 class="mb-4 fw-bold">Ajout d'une facture</h2>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold">Entrez la date début:</label>
    <input v-model="dateFacture" type="date" class="form-control form-control-lg rounded-0" required>
</div>
  <div class="mb-3 text-start">
  <label class="form-label fw-semibold">Entrez la date de fin:</label>
    <input v-model="dateFin" type="date" class="form-control form-control-lg rounded-0" required>
</div>
 <div class="mb-3 text-start">
  <label class="form-label fw-semibold">Entrez le mois :</label>
    <input v-model="mois" type="month" class="form-control form-control-lg rounded-0" required>
</div>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold">Id-Compteur:</label>
     <select class="form-select form-select-lg rounded-0" v-model="compteurId" required>
        <option value="" disabled>Choisir un compteur</option>
        <option v-for="compteur in compteurs" :key="compteur.id" :value="compteur.id">
            {{ compteur.numCompteur}}
        </option>
    </select>
</div>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold" >Saisir frais de transaction:</label>
    <input v-model="fraisTransaction" type="text" class="form-control form-control-lg rounded-0">
    <small>Si vide, 2% sera appliqué par défaut</small>
  </div>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold" >Entrez le montant de la facture:</label>
    <input v-model="montantFacture" type="number" class="form-control form-control-lg rounded-0" required>
</div>
<div class="mb-3 text-start">
<label class="form-label fw-semibold"> Montant Total:</label>
<input :value="Math.ceil(montantTotal)" type="number" readonly class="form-control form-control-lg rounded-0"
 style="background-color:#f0f0f0"
>
</div>
<div class="d-flex mt-3">
 <button class="btn w-100 rounded-0">Valider</button>
</div>

</form>
</div>
</template>

<script setup lang="ts">
import {ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import Swal from "sweetalert2";
import axiosInstance from "@/axiosInstance";


const router= useRouter();
const dateFacture= ref("");
const dateFin= ref("");
const mois= ref("");
const montantFacture= ref((<number | null>(null)));
const fraisTransaction=  ref(<number | null>(null));
const compteurId= ref("");
const compteurs= ref([]);



const montantTotal= computed(() => {
  if(!montantFacture.value) return 0;
   const frais = fraisTransaction.value != null ? fraisTransaction.value : 0.02;
  return montantFacture.value + montantFacture.value * frais;
});

onMounted(async ()  =>{
    try{
      
        const res= await axiosInstance.get("http://localhost:3000/compteurs");
        compteurs.value= res.data;
    }catch(err){
        console.error("Erreur lors de la récupération des consommations:", err)
    }
});

const submitForm = async () => {
  try {
  
    await axiosInstance.post("http://localhost:3000/factures", {
      dateFacture: dateFacture.value,
      dateFin: dateFin.value,
      mois: mois.value,
      montantFacture: montantFacture.value,
       fraisTransaction: fraisTransaction.value != null ? fraisTransaction.value : undefined,
      compteurId: compteurId.value,
    });

    Swal.fire({
      title: "Facture ajoutée avec succès",
      icon: "success",
      confirmButtonText: "OK",
      timer: 1500,
    }).then(() => {
      router.push("/listefacture");
    });

    // Reset seulement si succès
    dateFacture.value = "";
    dateFin.value="";
    mois.value= "";
    compteurId.value = "";
    montantFacture.value = null;
    fraisTransaction.value= null;
  } catch (err: any) {
    console.error("Erreur lors de l'ajout d'une facture :", err);

    if (err.response && err.response.status === 400) {
      // Erreur métier (facture déjà existante)
      Swal.fire({
        icon: "error",
        title: "Facture déjà existante",
        text:
          err.response.data.message ||
          "Une facture existe déjà pour ce mois et ce compteur.",
        confirmButtonText: "OK",
      });
    } else {
      // Erreur serveur ou autre
      Swal.fire({
        icon: "error",
        title: "Erreur serveur",
        text: "Une erreur est survenue lors de l'ajout de la facture.",
        confirmButtonText: "OK",
      }).then(() => {
        router.push("/facture");
      });
    }
  }
};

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
.mon-bouton{
  color: white;
  background-color: #34495e;
  text-decoration: none;
  font-size: 1.5rem;

}

.login-card {
  max-width: 600px;
  width: 100%;
  background: #fff;
}
</style>