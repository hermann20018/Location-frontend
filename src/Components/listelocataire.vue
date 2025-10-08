<template>
  <br>
<h1>Liste des locataires</h1><br>
<RouterLink to="/locataire" class="btn mb-3 rounded-0 ">Ajoutez-un locataire</RouterLink>
<div class="table-responsive">
<table class="table table-bordered table-hover">
<thead>
    <tr class="table-success">
      <th scope="col" class="text-center align-middle">Nom</th>
      <th scope="col" class="text-center align-middle">Prénom</th>
      <th scope="col" class="text-center align-middle">Contact</th>
      <th scope="col" class="text-center align-middle">Numéro-Décompteur</th>
      <th scope="col" class="text-center align-middle">Actions</th>


    </tr>
</thead>
<tbody>
    <tr v-for="locataire in paginatedLocataires" :key="locataire.id">
        <td class="text-center align-middle">{{ locataire.nom }}</td>
        <td class="text-center align-middle">{{ locataire.prenom }}</td>
        <td class="text-center align-middle">{{ locataire.contact }}</td>
        <td class="text-center align-middle"> 
  <span v-for="(d, index) in locataire.decompteurs || []" :key="index">
    {{ d.numDecompteur }}
    <span v-if="index !== (locataire.decompteurs?.length ?? 0) - 1">, </span>
  </span>
</td>
<td class="text-center align-middle">
  <div class="d-flex flex-wrap justify-content-center gap-2">
 <RouterLink :to="`/modifierLocataire/${locataire.id}`" class="btn me-2">Modifier</RouterLink>
 <RouterLink :to="`/AddecompteurToLocataire/${locataire.id}`" class="btn  me-2" style="background-color: #34495e;" >Ajouter-Décompteur</RouterLink>
 <button class="btn" style="background-color:  #B22222;" @click="deleteLocataire(locataire.id)">Supprimer</button>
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

import { ref, onMounted, computed } from 'vue';
import Swal from "sweetalert2";
import { useRouter } from "vue-router";
import axiosInstance from '@/axiosInstance';
import Pagination from './Pagination.vue';
const router= useRouter();
const currentPage = ref(1)
const itemsPerPage = 5

interface Decompteur{
    numDecompteur: number;
}
interface Locataire{
   id: number,
   nom: string,
   prenom: string,
   contact: string
   decompteurs?: Decompteur[];
}
const locataires= ref<Locataire[]>([]);

const fetch= async () => {
    try{
        const res= await axiosInstance.get("http://localhost:3000/locataires");
        locataires.value= res.data;
    }catch(err){
        console.error("Erreur lors de la récupération des locataires:", err)
    }
}

const deleteLocataire= async (id: number) =>{
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
      confirmButton:  "btn-swal-confirm",
      cancelButton:  "btn-swal-cancel"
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
     
      await axiosInstance.delete(`http://localhost:3000/locataires/${id}`);
      locataires.value= locataires.value.filter(l =>  l.id !== id),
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
            router.push("/listelocataire")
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

const paginatedLocataires = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return locataires.value.slice(start, end)
})
 
const totalPages = computed(() =>
  Math.ceil(locataires.value.length / itemsPerPage)
)
onMounted(()  =>{
    fetch();
});


</script>

<style scoped>
 .btn{ 
  color: white;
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


</style>
<style>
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