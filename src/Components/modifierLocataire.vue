<template>
<div class="login-container d-flex justify-content-center align-items-center vh-100">
<form @submit.prevent="submitForm" class="card shadow-lg p-4 border-0 rounded-1 login-card text-center">
<h2 class="text-center">Modifier les Informations d'un Locataire</h2>
<div class="mb-3 text-start">
  <label class="form-label fw-semibold">Nom du Locataire:</label>
    <input v-model="nom" type="text" class="form-control form-control-lg rounded-0" @input="nom = nom.replace(/[^a-zA-Z\s]/g, '')"required>
</div>
<div class="mb-3 text-start" >
    <label class="form-label fw-semibold">Prénom du Locataire:</label>
    <input v-model="prenom" type="text" class="form-control form-control-lg rounded-0" @input="prenom = prenom.replace(/[^a-zA-Z\s]/g, '')" required>
</div>
<div class="mb-3 text-start" >
    <label class="form-label fw-semibold">Contact du Locataire:</label>
     <vue-tel-input v-model="contact" :default-country="'BJ'" :preferred-countries="['FR','US']" class="form-control form-control-lg rounded-0"></vue-tel-input>
</div>
<div v-for="(d, index) in decompteurs" :key="d.id" class="mb-3 text-start" >
    <label class="form-label fw-semibold">Numéro du Décompteur:</label>
    <input v-model="d.numDecompteur" type="text" class="form-control form-control-lg rounded-0" @input="d.numDecompteur = d.numDecompteur.replace(/[^0-9]/g, '')" required>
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
import {VueTelInput} from "vue-tel-input";
import axiosInstance from "@/axiosInstance";


const route = useRoute();
const router= useRouter();

const locataireId= Number(route.params.id);

const nom= ref("");
const prenom= ref("");
const contact= ref("");

interface Decompteur{
    id: number;
    numDecompteur: string;
}
const decompteurs = ref<Decompteur[]>([]);

const fetchLocataire= async () => {
    try{
        const res= await axiosInstance.get(`http://localhost:3000/locataires/${locataireId}`);
         console.log("Locataire reçu:", res.data);
        const locataire = res.data;
        nom.value = locataire.nom;
        prenom.value = locataire.prenom;
        contact.value= locataire.contact;
        if(locataire.decompteurs && locataire.decompteurs.length > 0) {
            decompteurs.value= locataire.decompteurs.map((d: any) =>({
                id: d.id,
                numDecompteur: d.numDecompteur
            }));
        }
    } catch(err) {
        console.error("Erreur lors du chargement des informations du locataire:", err)
    }

 };

 const submitForm = async () => {
  try {
    await axiosInstance.put(`http://localhost:3000/locataires/${locataireId}`, {
      nom: nom.value,
      prenom: prenom.value,
      contact: contact.value,
      decompteurs: decompteurs.value,
    });
     Swal.fire({
            title: "Locataire Modifié avec succès",
            icon: "success",
            draggable: true,
            confirmButtonText: "OK",
            timer: 1500
        }).then(() => {
            router.push("/listelocataire")
        });
  } catch (err) {
    console.error("Erreur lors de la modification:", err);
  }
};

onMounted(() =>{
    fetchLocataire();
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