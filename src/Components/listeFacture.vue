<template>
  <br><br>
<h1>Liste  des Factures</h1> <br>
<div class="mb-3 d-flex justify-content-end align-items-center gap-2">
  <input 
    type="month" 
    v-model="searchDate" 
    class="form-control form-control-lg rounded-0"
    placeholder="Sélectionnez le mois et l'année" 
    style="max-width: 250px;"
      @change="filterFactures"
  />
  <button class="btn rounded-0" style="background-color:  #34495e;" @click="resetFilter">Réinitialiser</button>
</div>

<RouterLink to="/facture" class="btn mb-3 rounded-0" style="font-size: 1.5rem;">Ajoutez-une facture</RouterLink>
<div class="table-responsive">
<table class="table table-bordered table-hover">
<thead>
    <tr class="table-success">
      <th scope="col" class="text-center align-middle">Période de la Facture</th>
      <th scope="col" class="text-center align-middle">Montant Facture</th>
      <th scope="col" class="text-center align-middle">Actions</th>
    </tr>
</thead>
<tbody> 
    <tr v-for="facture in paginatedFacture" :key="facture.id">
        <td class="text-center align-middle">Facture allant du  {{ facture.dateFacture }} au {{ facture.dateFin}} pour le mois de 
{{ new Date(facture.mois).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) }}</td>
        <td class="text-center align-middle">{{ facture.montantFacture }}</td>
        <td class="text-center align-middle">
         <div class="d-flex flex-wrap justify-content-center gap-2">
         <RouterLink :to="`/modifierFacture/${facture.id}`" class="btn me-2">Update</RouterLink>
          <button @click="goToMontant(facture.id)" class="btn me-2" style="background-color: #34495e;">Montantàpayer</button>
        <button class="btn" style="background-color: #B22222;" @click="deleteFacture(facture.id)">Delete</button>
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
import {ref, onMounted, computed} from "vue";
import Swal from "sweetalert2";
import { useRoute, useRouter } from "vue-router";
import axiosInstance from "@/axiosInstance";
import Pagination from './Pagination.vue';

const router= useRouter();
const route= useRoute();
const currentPage = ref(1)
const itemsPerPage = 5
interface Consommation {
  id: number;
  index: number | string;
  nouveauIndex: number | string;
}

interface Facture{
    id: number;
    dateFacture: string;
    dateFin: string;
    mois: string
    compteur?:{ 
       nomProprietaire: string;
    };
    montantFacture: number
    consommations?: Consommation[];
}

const searchDate = ref<string | null>(null);
const allFactures = ref<Facture[]>([]); 



const goToMontant = async (id: number) => {
  try {
    
    const res = await axiosInstance.get(`http://localhost:3000/factures/${id}/repartition`);
    const repartition = res.data.repartition;
    console.log("Repartition reçue :", repartition);
    if (!repartition || repartition.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Aucune consommation",
        text: "Vous n'avez pas attribué de consommation à vos décompteurs pour effectuer ce calcul.",
        confirmButtonText: "OK"
      });
      return;
    }
    Swal.fire({
      title: "Part calculé avec succès",
      icon: "success",
      draggable: true,
      confirmButtonText: "OK",
      timer: 1500
    }).then(() => {
      router.push(`/montantapayer/${id}`);
    });
  }  catch (err: any) {
    // Ici on intercepte les erreurs du backend
    if (err.response && err.response.data?.message === "Consommation totale = 0, impossible de répartir") {
      Swal.fire({
        icon: "warning",
        title: "Aucune consommation",
        text: "Vous n'avez pas attribué de consommation à vos décompteurs pour effectuer ce calcul.",
        confirmButtonText: "OK"
      });
    } else {
      console.error("Erreur lors du calcul de la répartition :", err);
      Swal.fire({
        icon: "error",
        title: "Erreur serveur",
        text: "Impossible de calculer la répartition.",
        confirmButtonText: "OK"
      });
    }
  }
};

const factures= ref<Facture[]>([]);

const deleteFacture= async (id: number) =>{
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
      await axiosInstance.delete(`http://localhost:3000/factures/${id}`);
      factures.value=factures.value.filter(l =>  l.id !== id),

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
            router.push("/listefacture")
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


const fetchFacture= async () => {
    try {
        const res= await axiosInstance.get("http://localhost:3000/factures");
        factures.value= res.data;
         allFactures.value = res.data;

    }catch(err){
        console.error("Erreur API factures:", err);
    }
};

const filterFactures = () => {
  if (!searchDate.value) {
    factures.value = [...allFactures.value];
    return;
  }

  const [selectedYear, selectedMonth] = searchDate.value.split('-').map(Number);

  factures.value = allFactures.value.filter(f => {
    const monthDate = new Date(f.mois); // convertir la string en Date si nécessaire
    const month = monthDate.getMonth() + 1; // getMonth() retourne 0-11
    const year = monthDate.getFullYear();

    return month === selectedMonth && year === selectedYear;
  });

    console.log('Factures filtrées :', factures.value);

  if (factures.value.length === 0) {
    Swal.fire({
      icon: 'info',
      title: 'Aucune facture trouvée',
      text: 'Aucune facture ne correspond au mois sélectionné.',
      confirmButtonText: 'OK'
    });
  }
};


const resetFilter = () => {
  factures.value= allFactures.value;
  searchDate.value = null;
};

const paginatedFacture = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return factures.value.slice(start, end)
})
 
const totalPages = computed(() =>
  Math.ceil(factures.value.length / itemsPerPage)
)
onMounted(() =>{
    fetchFacture();
    // fetch();
})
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
