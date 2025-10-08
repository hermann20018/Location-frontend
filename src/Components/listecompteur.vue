<template>
<h1>Liste des Compteurs </h1><br>
<div class="table-responsive">
 <RouterLink to="/compteur" class="btn rounded-0" style="font-size: 1.5rem; margin-right: 150px; margin-bottom: 10px;">Ajoutez-un compteur</RouterLink>
<table class="table table-bordered table-hover " style="max-width: 1000px; margin-right: 200px;">
<thead>
    <tr class="table-success">
      <th scope="col" class="text-center align-middle">Numéro Compteur</th>
      <th scope="col" class="text-center align-middle">Actions</th>

    </tr>
</thead>
<tbody>
    <tr v-for="compteur in compteurs" :key="compteur.id">
        <!-- <td class="text-center align-middle">{{ compteur.nomProprietaire }}</td> -->
        <td class="d-flex justify-content-center align-middle">{{ compteur.numCompteur }}</td>
        <td class=" text-center align-middle gap-2">
            <RouterLink :to="`/modifierCompteur/${compteur.id}`" class="btn me-2">Modifier</RouterLink>
            <button type="submit" class="btn" style="background-color: #B22222;" @click="deleteCompteur(compteur.id)">Supprimer</button>
        </td>
    </tr>
</tbody>
</table>
</div>


</template>

<script setup lang="ts">
import {ref, onMounted} from'vue'
import axios from "axios";
import Swal from "sweetalert2";
import { useRouter } from "vue-router";
import axiosInstance from '@/axiosInstance';

const router= useRouter();
interface CompteurPrincipal{
    id: number,
    numCompteur: number,
};

const compteurs= ref<CompteurPrincipal[]>([]);
const fetchCompteur= async () =>{
     try {
     
        const res= await axiosInstance.get("http://localhost:3000/compteurs");
        compteurs.value= res.data;
    }catch(err){
        console.error("Erreur API compteurs:", err);
    }
}

const deleteCompteur= async (id: number) =>{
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
     
      await axiosInstance.delete(`http://localhost:3000/compteurs/${id}`);
      compteurs.value= compteurs.value.filter(c =>  c.id !== id),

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
            router.push("/listecompteur")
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
    fetchCompteur();

})
  

</script>

<style>
 .btn{ color: white;
  background-color: #1abc9c;
  text-decoration: none;
  font-size: 1rem;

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