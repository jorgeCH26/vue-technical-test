import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/consulta' },
    { path: '/consulta', name: 'consulta', component: () => import('../views/ConsultaView.vue') },
    { path: '/alta', name: 'alta', component: () => import('../views/AltaView.vue') },
  ],
})
