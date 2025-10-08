<template>
  <form @submit.prevent="submitForm" class="card bg-transparent border-0 shadow-sm p-4 mx-auto" style="max-width: 1000px;">
    <h1 class="text-center">Ajout de la consommation</h1>

    <!-- Choix de la facture -->
    <div class="mb-3">
      <label class="col-sm-2 col-form-label">Id-Facture:</label>
      <div class="col-sm-12">
        <select class="form-select" v-model="factureId" @change="loadDecompteurs()" required>
          <option value="null" disabled>Choisir une facture</option>
          <option v-for="facture in factures" :key="facture.id" :value="facture.id" :disabled="facture.factureConsommation" >
            {{ facture.compteur.nomProprietaire }}, Facture du: {{ facture.dateFacture }} au {{ facture.dateFin }}
        </option>
        </select>
      </div>
    </div>

    <!-- Décompteurs liés à la facture -->
    <div v-for="decompteur in decompteurs" :key="decompteur.id" class="mb-3 border p-2 rounded">
      <label>{{ decompteur.locataire?.nom }} {{ decompteur.locataire?.prenom }}: N°/{{ decompteur.numDecompteur }}</label>
      <div class="row">
        <!-- Index précédent -->
        <div class="col-sm-6 mb-2">
         <input 
            type="text" 
            class="form-control" 
            v-model="decompteur.indexPrecedent"
            :disabled="decompteur.dernierIndex !== null"
            placeholder="Index précédent"
            @input="decompteur.indexPrecedent = decompteur.indexPrecedent.replace(/[^0-9.,]/g, '')"
            required
          >
        </div>

        <!-- Nouveau index -->
        <div class="col-sm-6 mb-2">
          <input 
            type="text" 
            class="form-control" 
            v-model="decompteur.nouveauIndex" 
            @input="decompteur.nouveauIndex = decompteur.nouveauIndex.replace(/[^0-9.,]/g, '')" 
            placeholder="Nouveau Index"
            required
          >
        </div>
      </div>
    </div>

    <div class="col-sm-12">
      <button class="btn btn-primary w-100">Valider</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import Swal from "sweetalert2";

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
    const res = await axios.get("http://localhost:3000/factures");
    factures.value = res.data;
  } catch (err) {
    console.error("Erreur récupération factures :", err);
  }
});

// Charger les décompteurs liés à la facture sélectionnée
const loadDecompteurs = async () => {
  if (!factureId.value) return;

  try {
    const res = await axios.get(`http://localhost:3000/factures/${factureId.value}/decompteurs`);
    console.log("Decompteurs reçus :", res.data);
    decompteurs.value = res.data.map((d: any) => ({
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
      await axios.post("http://localhost:3000/consommations", {
        decompteurId: d.id,
        index: d.indexPrecedent,
        nouveauIndex: d.nouveauIndex,
        factureId: Number(factureId.value)
      });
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