<template>
<h1>Liste des Consommations </h1><br>
<RouterLink to="/consommation" class="btn mb-3 rounded-0" style="font-size: 1.5rem;">Ajoutez-une consommation</RouterLink>
<div class="table-responsive">
<table class="table table-bordered table-hover">
<thead>
    <tr class="table-success">
      <th scope="col" class="text-center align-middle">Décompteur</th>
      <th scope="col" class="text-center align-middle">Index</th>
      <th scope="col" class="text-center align-middle">Nouveau Index</th>
      <th scope="col" class="text-center align-middle">Facture</th>
      <th scope="col" class="text-center align-middle">Actions</th>
    </tr>
</thead>
<tbody>
    <tr v-for="consommation in paginatedConsommation" :key="consommation.id">
     <td class="text-center align-middle">
  {{ consommation.decompteur?.locataire
      ? (consommation.decompteur.locataire.deletedAt
          ? `${consommation.decompteur.locataire.nom} (Supprimé)`
          : `${consommation.decompteur.locataire.nom} ${consommation.decompteur.locataire.prenom}`)
      : "Locataire supprimé" 
  }}
</td>

        <td class="text-center align-middle">{{ consommation.index }}</td>
        <td class="text-center align-middle">{{ consommation.nouveauIndex }}</td>
        <td class="text-center align-middle">Facture du {{ consommation.facture?.dateFacture }} au {{ consommation.facture?.dateFin}}</td>
        <td class="text-center align-middle">
  <div class="d-flex flex-wrap justify-content-center gap-2">
        <RouterLink :to="`/modifierConso/${consommation.id}`" class="btn me-2">Modifier</RouterLink>
        <button class="btn"style="background-color: #B22222;" @click="deleteConsommation(consommation.id)">Supprimer</button>
      </div>
      </td>
      </tr>
</tbody>
</table>
</div>
<Pagination
      :currentPage="currentPage"
      :totalPages="totalPages"
      @update:currentPage="currentPage = $event"
    />
</template>

<script setup lang="ts">
import {ref, onMounted, computed} from'vue'
import Swal from "sweetalert2";
import { useRouter } from "vue-router";
import axiosInstance from '@/axiosInstance';
import Pagination from './Pagination.vue';
const router= useRouter();
const currentPage = ref(1)
const itemsPerPage = 5

interface Locataire {
  id: number;
  nom: string;
  prenom: string;
  contact: string;
  deletedAt?: string | Date| null;
};
const locataires= ref<Locataire[]>([]);
interface Decompteur {
  id: number;
  numDecompteur: number;
  locataire: Locataire;
};

interface Compteur {
  id: number;
  nomProprietaire: string;
};

interface Facture {
  id: number;
  dateFacture: Date;
  dateFin: Date;
  compteur: Compteur;
};

interface Consommation {
  id: number;
  index: number;
  nouveauIndex: number;
  decompteur?: Decompteur;
  facture?: Facture;
};
const paginatedConsommation = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return consommations.value.slice(start, end)
})
 
const totalPages = computed(() =>
  Math.ceil(consommations.value.length / itemsPerPage)
)
const consommations= ref<Consommation[]>([]);
const fetchConsommation= async () => {
    try{
       const token = localStorage.getItem("token");
        const res= await axiosInstance.get("http://localhost:3000/consommations");
        console.log(res.data);
        consommations.value= res.data;
    }catch(err){
        console.error("Erreur API consommations:", err)
    }
}

const deleteConsommation= async (id: number) =>{
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
      confirmButton: "btn-swal-confirm",
      cancelButton: "btn-swal-cancel"
    },
    buttonsStyling: false
  });
    swalWithBootstrapButtons.fire({
    
    title: "Voulez-vous vraiment effectuer cette suppression?",
    text: "Cette action est irréversible",
    icon: "warning",
    showCancelButton: true,
    cancelButtonText: "No, cancel!",
    confirmButtonText: "Yes, delete it!",
    reverseButtons: true
  }) .then( async(result) => {
  if (result.isConfirmed) {
    try {
      const token = localStorage.getItem("token");
      await axiosInstance.delete(`http://localhost:3000/consommations/${id}`);
      consommations.value=consommations.value.filter(l =>  l.id !== id),

      swalWithBootstrapButtons.fire({
     
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
    } catch(err) {
        console.error("Erreur lors de la suppression:", err);
        Swal.fire({
         
            icon: "error",
            title: "Une erreur est survenue",
            confirmButtonText: "OK"
         }).then(() => {
            router.push("/listeconsommation")
         })
    }
     } else if (
    /* Read more about handling dismissals below */
    result.dismiss === Swal.DismissReason.cancel
  ) {
    swalWithBootstrapButtons.fire({
     
      title: "Cancelled",
      text: "Your imaginary file is safe :)",
      icon: "error"
    });
  }
});
};


onMounted(()=> {
fetchConsommation();

})
  

</script>

<style>
 .btn{ color: white;
  background-color: #1abc9c;
  text-decoration: none;
  font-size: 1.3rem;

}
.mon-bouton{
  color: white;
  background-color: #34495e;
  text-decoration: none;
  font-size: 1rem;

}
.btn:hover{
    text-decoration: none;
    background-color: #1abc9c;
    color: white;
}

.swal2-actions {
  display: flex !important;
  justify-content: center !important; /* ou flex-end si tu veux à droite */
  gap: 0.5rem !important; /* espace entre les boutons */
}

/* sweetalert2 custom buttons */
.btn-swal-confirm {
  background-color: #28a745 !important; /* vert */
  color: white !important;
  border: none !important;
  padding: 0.5rem 1.2rem !important;
  font-size: 1rem !important;
  border-radius: 4px !important;
}

.btn-swal-cancel {
  background-color: #dc3545 !important; /* rouge */
  color: white !important;
  border: none !important;
  padding: 0.5rem 1.2rem !important;
  font-size: 1rem !important;
  border-radius: 4px !important;

}
</style>