import Compteur from "./form/compteur.form.vue";
import Consommation from "./form/consommation.form.vue";
import Decompteur from "./form/decompteur.form.vue";
import Facture from "./form/facture.form.vue";
import Locataire from "./form/locataire.form.vue";
import Accueil from "./views/accueil.vue";
import listeFacture from "./Components/listeFacture.vue";
import Montantapayer from "./Components/Montantapayer.vue";
import Listelocataire from "./Components/listelocataire.vue";
import Listecompteur from "./Components/listecompteur.vue";
import Listeconsommation from "./Components/listeconsommation.vue";
import ModifierCompteur from "./Components/modifierCompteur.vue";
import ModifierLocataire from "./Components/modifierLocataire.vue";
import ModifierConso from "./Components/modifierConso.vue";
import ModifierFacture from "./Components/modifierFacture.vue";
import Addecompteur from "./Components/addecompteur.vue";
import Login from "./views/login.vue";
import Register from "./views/register.vue";
import path from "path";
import Authlayout from "./layouts/Authlayout.vue";
import Defaultlayout from "./layouts/Defaultlayout.vue";




export const routes=[
    {path: "/", redirect: "login"},
   { 
    path:"/", component: Defaultlayout, 
    children: [
        {path: "/accueil", component: Accueil},
        {path: "/compteur", component: Compteur, meta: {requiresAuth: true}},
        {path: "/consommation", component: Consommation , meta: {requiresAuth: true}},
        {path: "/decompteur", component: Decompteur, meta: {requiresAuth: true}},
        {path: "/facture", component: Facture, meta: {requiresAuth: true}},
        {path: "/locataire", component: Locataire, meta: {requiresAuth: true}},
        {path: "/listefacture", component: listeFacture, meta: {requiresAuth: true}},
        {path: "/montantapayer/:id", component: Montantapayer, meta: {requiresAuth: true}},
        {path: "/listelocataire", component: Listelocataire, meta: {requiresAuth: true}},
        {path: "/listecompteur", component: Listecompteur, meta: {requiresAuth: true}},
        {path: "/listeconsommation", component: Listeconsommation, meta: {requiresAuth: true}},
        {path: "/modifierCompteur/:id", component: ModifierCompteur, meta: {requiresAuth: true}},
        {path: "/modifierLocataire/:id", component: ModifierLocataire, meta: {requiresAuth: true}},
        {path: "/modifierConso/:id", component: ModifierConso, meta: {requiresAuth: true}},
        {path: "/modifierFacture/:id", component: ModifierFacture, meta: {requiresAuth: true}},
        {path: "/addecompteurToLocataire/:id", component: Addecompteur},
]
},
    {
        path:"/", component: Authlayout, 
        children: 
        [
            {path: "/login", component: Login},
            {path: "/register", component: Register}
        ]
    }
]

