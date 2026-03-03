import { createRouter, createWebHistory } from 'vue-router'
import ChiTiet from '../components/Chitiet.vue'

const routes = [
  {
    path: '/employee/:id',
    component: ChiTiet
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router