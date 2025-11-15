import { createRouter, createWebHashHistory } from "vue-router"

import LoginPage from "../pages/LoginPage.vue"
const BoardPage = () => import('../pages/BoardPage.vue') // lazy load

import { useAuthStore } from "../stores/auth"

const routes = [
    {
        path: '/login',
        name: 'login',
        component: LoginPage
    },

    {
        path: '/board',
        name: 'board', // name verdigimiz icin router.push({ name: 'board' }) 
        //Yönlendirme daha güvenli: /board path’i değişse bile (/dashboard yapsan), name: 'board' sabit kalır.
        component: BoardPage,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: '/',
        redirect: {name: 'board'}
        //redirect path (string) ya da named route ister; component kabul etmez.
        //Ya path ver: redirect: '/board'
        //Ya da route’a bir name verip: name: 'board' → redirect: { name: 'board' }
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

router.beforeEach((to) => { // global navigation guard
    const auth = useAuthStore()    
    
    // Korumalı rota + token yok → login
    if (to.meta.requiresAuth && !auth.token) {
        return { name: 'login' }
    }

    // Login sayfası + zaten girişli → board
    if (to.name === 'login' && auth.token) {
        return { name: 'board' }
    }

    // Diğer tüm durumlarda izin ver
    return true
})

export default router