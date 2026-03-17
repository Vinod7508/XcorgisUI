import { createRouter, createWebHistory } from 'vue-router'
import Departmentview from '@/views/departmentview.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/departments',
      name: 'departments',
      component: Departmentview
    }
  ]
})

export default router
