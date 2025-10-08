import { ref } from "vue";
// token réactif
export const token = ref(localStorage.getItem("token"));
// récupérer le token
export const getToken = () => token.value;
// vérifier si l'utilisateur est connecté
export const isAuthenticated = () => !!token.value;

// mettre à jour le token (login / logout)
export const setToken = (newToken: string | null) => {
  token.value = newToken;
  if (newToken) {
    localStorage.setItem("token", newToken);
  } else {
    localStorage.removeItem("token");
    token.value= null;
  }
};
