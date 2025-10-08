import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'
import {routes} from './routes'
import VueTelInput from 'vue-tel-input'
import 'vue-tel-input/vue-tel-input.css';
import { isAuthenticated } from './utils/auth'

const router= createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to, from, next) => {
    if(to.meta.requiresAuth && !isAuthenticated()){
        next("/login");
    }else{
        next();
    }
});
const app= createApp(App);
app.component('VueTelInput', VueTelInput);
app.use(router);
app.mount('#app');
