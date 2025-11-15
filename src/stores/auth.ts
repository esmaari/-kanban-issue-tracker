import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useApi } from "../composables/useApi";

export const useAuthStore = defineStore('auth', () => {
    
    const token = ref<string | null>(localStorage.getItem('TOKEN_KEY'))

    // expiresAt (ms cinsinden timestamp)
    const expiresAt = ref<number | null>(
        localStorage.getItem('TOKEN_EXP') ? Number(localStorage.getItem('TOKEN_EXP')) : null
    )

    const { request } = useApi() // apiyi kullanmak icin const
    const isLogged = computed(() => !!token.value)

    async function login(username:string, password:string) {

        try {

            const res = await request('/login', { // api nin kullanildigi yer
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({username, password})
            })
            token.value = res.accessToken
            localStorage.setItem('TOKEN_KEY', token.value!) // sondaki ! anlami: non-null assertion operator
            //Yani: “eminim bu değer null değil, bana güven” demektir.


            //30 dk sonrası (demo)
            const exp = Date.now() + 50 * 60 * 1000
            expiresAt.value = exp
            localStorage.setItem('TOKEN_EXP', String(exp))

        } catch (e: any) {
            if (e?.code === 401 || e?.message === 'invalid_credentials') {
                throw new Error('invalid_credentials')
            }
            throw new Error('unexpected')
        }

        
    }


    function logout() {
        //temizle
        token.value = null
        expiresAt.value = null                
        localStorage.removeItem('TOKEN_KEY')
        localStorage.removeItem('TOKEN_EXP')   
    }


    return {token, expiresAt, login, logout, isLogged}
})