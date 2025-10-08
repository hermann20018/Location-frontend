<template>
<div class="login-container d-flex justify-content-center align-items-center vh-100">
<form @submit.prevent="submitForm" class="card shadow-lg p-4 border-0 rounded-1 login-card text-center">
    <h2 class="text-center">Modifier une Facture</h2>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold">Date début :</label>
    <input v-model="dateFacture" type="date" class="form-control form-control-lg rounded-0" required>
</div>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold">Date Fin :</label>
    <input v-model="dateFin" type="date" class="form-control form-control-lg rounded-0" required>
</div>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold">Mois:</label>
    <input v-model="mois" type="date" class="form-control form-control-lg rounded-0" required>
</div>
<div class="mb-3 text-start" >
    <label class="form-label fw-semibold">Montant Facture:</label>
    <input v-model="montantFacture" type="text" class="form-control form-control-lg rounded-0" @input="montantFacture = montantFacture.replace(/[^0-9]/g, '')" required>
</div>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold">Compteur:</label>
     <select class="form-select form-select-lg rounded-0" v-model="compteurId" required>
        <option value="" disabled>Choisir un compteur</option>
        <option v-for="compteur in compteurs" :key="compteur.id" :value="compteur.id">
            {{ compteur.numCompteur }}
        </option>
    </select>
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


const factureId= Number(route.params.id);
const dateFacture= ref("");
const dateFin= ref("");
const mois= ref("");                           
const montantFacture= ref("");
const compteurId= ref("");
const compteurs= ref([]);

onMounted(async ()  =>{
    try{
        const res= await axiosInstance.get("http://localhost:3000/compteurs");
        compteurs.value= res.data;
    }catch(err){
        console.error("Erreur lors de la récupération des consommations:", err)
    }
});

const fetchFacture= async () =>{
    try{
       
        const res= await axiosInstance.get(`http://localhost:3000/factures/${factureId}`);
        const facture= res.data;
        dateFacture.value= facture.dateFacture;
        dateFin.value= facture.dateFin;
        mois.value= facture.mois;
        montantFacture.value= facture.montantFacture;
        compteurId.value = facture.compteur?.id ?? "";
    }catch(err){ 
        console.error("Erreur lors du chargement des informations de la facture:", err)
    }
}

const submitForm = async () => {
  try {
   
    await axiosInstance.put(`http://localhost:3000/factures/${factureId}`, {
      dateFacture: dateFacture.value,
        dateFin: dateFin.value,
        mois: mois.value,
     montantFacture: montantFacture.value,
     compteurId: compteurId.value,
    });
     Swal.fire({
            title: "Facture Modifié avec succès",
            icon: "success",
            draggable: true,
            confirmButtonText: "OK",
            timer: 1500
        }).then(() => {
            router.push("/listefacture")
        });
  } catch (err) {
    console.error("Erreur lors de la modification:", err);
  }
};

onMounted(() =>{
    fetchFacture();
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