import { createRouter, createWebHistory } from 'vue-router'
import { computed } from 'vue'
import store from '@/store'
import layout from '@/layout/index.vue'
import { homeList } from './modules/home'
import { organizeList } from './modules/organize'
import { systemList } from './modules/system'
import { businessList } from './modules/business'

const routes = [
  {
    path: '/',
    name: 'layout',
    redirect: '/home',
    component: layout,
    children: [...homeList, ...businessList, ...organizeList, ...systemList]
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login/index.vue')
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/error/index.vue')
  }
]

const router = createRouter({
  // history: createWebHashHistory(),
  history: createWebHistory(),
  routes
})

export default router
