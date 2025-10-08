<template>
<div class="login-container d-flex justify-content-center align-items-center vh-100">
<form @submit.prevent="submitForm" class="card shadow-lg p-4 border-0 rounded-1 login-card text-center">
<h2 class="text-center">Modifier les consommations</h2>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold">Index:</label>
 <input v-model="index" type="text" class="form-control form-control-lg rounded-0"  @input="index = index.replace(/[^0-9.,]/g, '')" required>
</div>
<div class="mb-3 text-start" >
    <label class="form-label fw-semibold">Nouveau Index:</label>
    <input v-model="nouveauIndex" type="text" class="form-control form-control-lg rounded-0"  @input="nouveauIndex = nouveauIndex.replace(/[^0-9.,]/g, '')" required>
</div>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold">Facture:</label>
     <select class="form-select form-select-lg rounded-0" v-model="factureId" required>
        <option value="" disabled>Choisir une facture</option>
        <option v-for="facture in factures" :key="facture.id" :value="facture.id">
           N°{{  facture.compteur.numCompteur }}, Facture du {{ facture.dateFacture}} au {{ facture.dateFin }}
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
import axios from "axios";
import Swal  from "sweetalert2";
import axiosInstance from "@/axiosInstance";

const route = useRoute();
const router= useRouter();


const consommationId=Number(route.params.id);

const index= ref("");
const nouveauIndex= ref("");
const factureId= ref("");
const factures= ref([]);



onMounted(async () =>{
    try{
 
        const res= await axiosInstance.get("http://localhost:3000/factures"); 
        factures.value= res.data;
        
    }catch(err) {
        console.error("Erreur lors de la récupération des factures:", err)
    }
});


const fetchConsommation= async () =>{
    try{
        
        const res= await axiosInstance.get(`http://localhost:3000/consommations/${consommationId}`);
        const consommation= res.data;
        index.value= consommation.index;
        nouveauIndex.value= consommation.nouveauIndex;
        factureId.value = consommation.facture?.id ?? "";
    }catch(err){
        console.error("Erreur lors du chargement des informations de la consommation:", err)
    }
}

const submitForm = async () => {
  try {
    
    await axiosInstance.put(`http://localhost:3000/consommations/${consommationId}`, {
      index: index.value,
      nouveauIndex: nouveauIndex.value,
       factureId: factureId.value,
    });
     Swal.fire({
            title: "Consommation Modifié avec succès",
            icon: "success",
            draggable: true,
            confirmButtonText: "OK",
            timer: 1500
        }).then(() => {
            router.push("/listeconsommation")
        });
  } catch (err) {
    console.error("Erreur lors de la modification:", err);
  }
};

onMounted(() =>{
    fetchConsommation();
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