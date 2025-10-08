<template>
  <div class="login-container d-flex justify-content-center align-items-center vh-100">
    <form @submit.prevent="submitForm" class="card shadow-lg p-4 border-0 rounded-1 login-card text-center">
      <h2 class="mb-4 fw-bold">Ajoutez-un Locataire</h2>
        <div class="mb-3 text-start">
         <label class="form-label fw-semibold">Nom:</label>
            <input v-model="nom" type="text" class="form-control form-control-lg rounded-0"  @input="nom = nom.replace(/[^a-zA-Z\s]/g, '')" required>
        </div>
        <div class="mb-3 text-start">
         <label class="form-label fw-semibold">Prénom:</label>
            <input v-model="prenom" type="text" class="form-control form-control-lg rounded-0"  @input="prenom = prenom.replace(/[^a-zA-Z\s]/g, '')"required>
        </div>
        <div class="mb-3 text-start">
         <label class="form-label fw-semibold">Contact:</label>
        <vue-tel-input v-model="contact" :default-country="'BJ'" :preferred-countries="['FR','US']"  @input="contact= contact.replace(/[^0-9]/g, '')"></vue-tel-input>
        </div>
        <div class="mb-3 text-start">
         <label class="form-label fw-semibold">Numéro-Décompteur:</label>
            <input v-model="numDecompteur" min="1" max="14" type="text" class="form-control form-control-lg rounded-0"@input="numDecompteur = numDecompteur.replace(/[^0-9]/g, ''); 
             "required>
        </div>
        <div class="mb-3 text-start">
        <label class="form-label fw-semibold">Id-Compteur:</label>
            <select class="form-select form-select-lg rounded-0" v-model="compteurId" required>
                <option value="" disabled>Choisir un compteur</option>
                <option v-for="compteur in compteurs" :key="compteur.id" :value="compteur.id">
                    {{ compteur.numCompteur }}
                </option>
            </select>
        </div>
     <div class="mb-3 row">
    <div  class="d-flex gap-2 mt-3">
     <button type="submit" class="btn w-50 py-2 fw-semibold rounded-0">Valider</button>
     <RouterLink to="/listelocataire" class="mon-bouton w-50 py-2 fw-semibold ">Liste des Locataires</RouterLink>
    </div>
</div>
    </form>

</div>
</template>

<script setup lang="ts">
import { ref, onMounted} from "vue";
import axios from "axios"; 
import Swal from "sweetalert2";
import {useRoute, useRouter} from "vue-router";
import {VueTelInput} from "vue-tel-input";
import axiosInstance from "@/axiosInstance";


const router= useRouter();
const nom= ref("");
const prenom= ref("");
const contact= ref("");
const numDecompteur= ref("");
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
const submitForm= async () =>{
    try{
         const res= await axiosInstance.post("http://localhost:3000/locataires", {
            nom: nom.value,
            prenom: prenom.value,
            contact: contact.value,
            compteurId: compteurId.value,
            numDecompteur: numDecompteur.value
        });
        Swal.fire({
            title: "Locataire  et décompteur crées avec succès",
            icon: "success",
            draggable: true,
            confirmButtonText: "OK",
            timer: 1500
        }).then(() => {
            router.push("/listelocataire")
        });
        console.log("Locataire et decompteur ajoutés avec succès:", res.data);
        nom.value="";
        prenom.value="";
        contact.value=""
        compteurId.value="";
        numDecompteur.value=""
    }catch(err){
        console.error("Erreur API LOCATAIRE:", err)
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