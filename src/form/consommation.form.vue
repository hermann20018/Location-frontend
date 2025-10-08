<template>
  <div class="login-container d-flex justify-content-center align-items-center vh-100">
<form @submit.prevent="submitForm"class="card shadow-lg p-4 border-0 rounded-1 text-center">
    <h2 class="text-center">Ajout de la consommation</h2><br>
    <!-- Choix de la facture -->
    <div class="mb-3 text-start">
      <label class="form-label fw-semibold"> Seletcionnez votre facture :</label>
        <select class="form-select form-select-lg rounded-0" v-model="factureId" @change="loadDecompteurs()" required>
          <option value="null" disabled>Choisir une facture</option>
          <option v-for="facture in factures" :key="facture.id" :value="facture.id" :disabled="facture.factureConsommation" >
            {{ facture.compteur.numCompteur }}, Facture du: {{ facture.dateFacture }} au {{ facture.dateFin }}
        </option>
        </select>
    </div>
   <!-- Tableau des décompteurs avec saisie du nouveau index -->
<div v-if="decompteurs.length > 0" class="mt-3">
  <table class="table table-bordered table-hover">
    <thead>
      <tr class="table-success"> 
        <th scope="col" class="text-center align-middle">Locataire</th>
        <th scope="col" class="text-center align-middle">N° Décompteur</th>
        <th scope="col" class="text-center align-middle">Index précédent</th>
        <th scope="col" class="text-center align-middle">Nouveau Index</th>
        <th scope="col" class="text-center align-middle">Consommation (kWh)</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="d in decompteurs" :key="d.id">
        <td class="text-center align-middle">{{ d.locataire?.nom }} {{ d.locataire?.prenom }}</td>
        <td class="text-center align-middle">{{ d.numDecompteur }}</td>
        <td class="text-center align-middle"><input 
            type="text" 
           class="form-control form-control-lg rounded-0" 
            v-model="d.indexPrecedent"
            :disabled="d.dernierIndex !== null"
            placeholder="Index précédent"
            @input="d.indexPrecedent = d.indexPrecedent.replace(/[^0-9.,]/g, '')"
            required
          ></td>
        <td class="text-center align-middle">
          <input 
            type="text" 
            class="form-control form-control-lg rounded-0"
            v-model="d.nouveauIndex"
            @input="d.nouveauIndex = d.nouveauIndex.replace(/[^0-9.,]/g, '')"
            placeholder="Nouveau Index"
            required
          >
        </td>
        <td class="text-center align-middle">{{ d.nouveauIndex && d.indexPrecedent ? Number(d.nouveauIndex) - Number(d.indexPrecedent) : 0 }}</td>
      </tr>
    </tbody>
  </table>
</div>
    <div class="d-flex mt-2">
      <button class="btn  w-100 rounded-0">Valider</button>
    </div>
</form>
</div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import Swal from "sweetalert2";
import axiosInstance from "@/axiosInstance";


// Typescript : structure pour le frontend uniquement
interface Decompteur {
  id: number;
  numDecompteur: string;
  locataire?: { nom?: string; prenom?: string };
  dernierIndex: string | null;   // dernier nouveauIndex saisi, récupéré depuis consommation
  indexPrecedent: string;        // champ affiché
  nouveauIndex: string;          // champ à saisir
}

const router = useRouter();

const factureId = ref<number | null>(null);
const factures = ref<any[]>([]);
const decompteurs = ref<Decompteur[]>([]);

// Charger toutes les factures
onMounted(async () => {
  try {
  
    const res = await axiosInstance.get("http://localhost:3000/factures");
    factures.value = res.data;
  } catch (err) {
    console.error("Erreur récupération factures :", err);
  }
});

// Charger les décompteurs liés à la facture sélectionnée
const loadDecompteurs = async () => {
  if (!factureId.value) return;

  try {
   
    const res = await axiosInstance.get(`http://localhost:3000/factures/${factureId.value}/decompteurs`);
    console.log("Decompteurs reçus :", res.data);
    decompteurs.value = res.data
    .filter((d: any) => d.locataire && !d.locataire.deletedAt )
    .map((d: any) => ({
      ...d,
      indexPrecedent: d.dernierIndex || "", // vide si première saisie
      nouveauIndex: ""                        // à remplir pour le mois courant
    }));
  } catch (err) {
    console.error("Erreur récupération décompteurs :", err);
  }
};

// Soumission du formulaire
const submitForm = async () => {
  if (!factureId.value) return;

   try {
    
    for (const d of decompteurs.value) {
      await axiosInstance.post("http://localhost:3000/consommations", {
        decompteurId: d.id,
        index: d.indexPrecedent,
        nouveauIndex: d.nouveauIndex,
        factureId: Number(factureId.value)
      })
    }

    Swal.fire({
      title: "Consommations ajoutées avec succès",
      icon: "success",
      confirmButtonText: "OK"
    }).then(() => router.push("/listeconsommation"));

  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Une erreur est survenue",
      text: "Consommations non soumises!",
      confirmButtonText: "OK"
    });
  }
};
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

.card {
  max-width: 800px;
  background: #fff;
  display: block;
}
</style>