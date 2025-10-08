<template>
  <div class="pagination">
    <button @click="prevPage" :disabled="currentPage === 1">⬅ Précédent</button>
 
    <button
      v-for="page in totalPages"
      :key="page"
      @click="goToPage(page)"
      :class="{ active: page === currentPage }"
    >
      {{ page }}
    </button>
 
    <button @click="nextPage" :disabled="currentPage === totalPages">Suivant ➡</button>
  </div>
</template>
 
<script setup>
 
 
const props = defineProps({
  currentPage: Number,
  totalPages: Number
})
 
const emit = defineEmits(['update:currentPage'])
 
function prevPage() {
  if (props.currentPage > 1) emit('update:currentPage', props.currentPage - 1)
}
 
function nextPage() {
  if (props.currentPage < props.totalPages) emit('update:currentPage', props.currentPage + 1)
}
 
function goToPage(page) {
  emit('update:currentPage', page)
}
</script>
 
<style>
.pagination {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
}
 
.pagination button {
  padding: 6px 12px;
  border: 1px solid #ccc;
  background-color: #fff;
  cursor: pointer;
  border-radius: 4px;
}
 
.pagination button.active {
  background-color: #1abc9c;
  color: #fff;
}
 
.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
 