<template>
  <div class="login-container d-flex justify-content-center align-items-center vh-100">
    <form @submit.prevent="submitForm"  class="card shadow-lg p-4 border-0 rounded-1 login-card text-center">
      <h2 class="text-center">Ajoutez-un decompteur </h2>
        <div class="mb-3 text-start">
         <label class="form-label fw-semibold">Numéro-Décompteur:</label>
            <input v-model="numDecompteur" type="text" class="form-control form-control-lg rounded-0" @input="numDecompteur = numDecompteur.replace(/[^0-9]/g, '')"required>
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
   <div class="col-sm-12">
 <button class="btn w-100 rounded-0">Valider</button>
</div>
    </form>
</div>

</template>

<script setup lang="ts">
import { ref, onMounted} from "vue";
import axios from "axios"; 
import Swal from "sweetalert2";
import {useRoute, useRouter} from "vue-router";
import axiosInstance from "@/axiosInstance";
const router= useRouter();
const route= useRoute();

const locataireId= Number(route.params.id);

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
        const res= await axiosInstance.post(`http://localhost:3000/locataires/${locataireId}/decompteurs`,
       {
         numDecompteur: numDecompteur.value,
         compteurId: compteurId.value,
       }
    );
    Swal.fire({
            title: "Décompteur ajouté avec succès",
            icon: "success",
            draggable: true,
            confirmButtonText: "OK",
            timer: 1500
        }).then(() => {
            router.push("/listelocataire")
        });
        console.log(" Décompteur ajouté avec succès:", res.data);
        compteurId.value="";
        numDecompteur.value=""
    }catch(err){
        console.error("Erreur API LOCATAIRE:", err)
    }
}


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