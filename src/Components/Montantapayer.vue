<template>
  <br><br><br>
<h1> Répartition de la facture du mois de {{ new Date(mois).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) }}</h1><br>
  <div class="info">
    <div class="left">
      <p><strong>Montant de la Facture :</strong> {{Math.ceil(montantFacture)}} FCFA</p>
      <p><strong>Consommation Totale :</strong> {{totalConsommation}} kWh</p>
 
    </div>
    <div class="right">
       <p><strong>Prix Unitaire :</strong> {{Math.ceil(prixUnitaire)}} FCFA</p>
      <p><strong> Frais de transaction:  {{ Math.ceil(montantFrais) }} (2 % du montant de la Facture</strong>)</p>
    </div>
   
   
    
  </div>
 

<button class="btn rounded-0 mb-2 me-2" style="background-color: #B22222;" @click="downloadPdf" >Télécharger PDF</button>
<RouterLink to="/listefacture" class="btn mb-2 rounded-0">Liste Facture</RouterLink>
<div class="table-responsive">
<table class="table table-bordered table-hover">
<thead>
    <tr class="table-success"> 
      <!-- <th scope="col">Décompteur</th> -->
      <th scope="col"  class="text-center">Locataire </th>
      <th scope="col"  class="text-center">Consommation</th>
      <th scope="col"  class="text-center">Montant à payer</th>
    </tr>
</thead>
<tbody>
    <tr v-for="item in repartition" :key="item.decompteurId">
        <!-- <td>{{ item.decompteurId }}</td> -->
          <td  class="text-center">{{ item.nom }} {{ item.prenom }} - Compteur n° {{ item.numDecompteur }}</td>
          <td  class="text-center">{{ item.consommation }}</td>
          <td  class="text-center">{{  Math.ceil(item.montantapayer)}}</td>
    </tr>
</tbody>
</table>
</div>

</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import axios from "axios";
import axiosInstance from "@/axiosInstance";

const route = useRoute();
const montantFacture= ref(0);
const fraisTransaction= ref(0);
const repartition = ref<any[]>([]);
const totalConsommation= ref(0);
const prixUnitaire= ref(0);
const dateFacture= ref("");
const dateFin= ref("")
const montantFrais=ref(0)
const mois= ref("");
onMounted(async () => {
  try {
    
    const res = await axiosInstance.get(`http://localhost:3000/factures/${route.params.id}/repartition`);
    repartition.value = res.data.repartition;
    mois.value= res.data.mois;
    totalConsommation.value= res.data.totalConsommation;
    prixUnitaire.value= res.data.prixUnitaire;
    montantFacture.value= res.data.montantFacture;
    fraisTransaction.value = res.data.frais ?? 0.02;
    montantFrais.value= res.data.montantFrais
    dateFacture.value = res.data.dateFacture;
    dateFin.value = res.data.dateFin;
  } catch (err) {
    console.error(err);
  }
});

const downloadPdf = async () => {
  try {
    const res = await axiosInstance.get(`http://localhost:3000/api/factures/${route.params.id}/pdf`, {
      responseType: "blob"
    });
 
    const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `facture-${route.params.id}.pdf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
 
  } catch (err) {
    console.error(err);
  }
};
</script>

<style>
 .info {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 40px;
      margin-bottom: 20px;
      padding: 15px 20px;
      background-color: #f0f8ff;
      border: 1px solid #b0c4de;
      border-radius: 8px;
    }
 
    .info .left,
    .info .right {
      width: 48%;
    }
 

</style>