import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue') },
  { path: '/people', name: 'people', component: () => import('../views/PeopleView.vue') },
  { path: '/space', name: 'space', component: () => import('../views/SpaceView.vue') },
  { path: '/equipment', name: 'equipment', component: () => import('../views/EquipmentView.vue') },
  { path: '/profile', name: 'profile', component: () => import('../views/ProfileView.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router