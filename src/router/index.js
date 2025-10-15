import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProjectView from '../views/ProjectView.vue'
import TeamView from '../views/TeamView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/proyecto', component: ProjectView },
    { path: '/equipo', component: TeamView }
  ]
})

export default router
