<template>
    <div class="login-container">
        <div class="is-loading">
            <p aria-live="polite" v-if="isLoading">Logging in...</p>
        </div>
        <form class="login-form" @submit.prevent="onSubmit">
            <label for="username">Username:</label>
            <input 
                autofocus
                id="username"
                v-model="username"
                type="text"
                autocomplete="username"
                :aria-invalid="!!usernameError"
                :aria-describedby="usernameError ? 'username-error' : ''"
            />
            <span v-if="usernameError" id="username-error" class="error-message" aria-live="polite">{{ usernameError }}</span>

            <label for="password">Password:</label>
            <input 
                autofocus
                id="password"
                v-model="password"
                type="password"
                autocomplete="current-password"
                :aria-invalid="!!passwordError"
                :aria-describedby="passwordError? 'password-error' : ''"
            />
            <span v-if="passwordError" id="password-error" class="error-message" aria-live="polite">{{ passwordError }}</span>

            <button 
                type="submit" 
                :disabled="isLoading"
            >
                <span v-if="!isLoading">LOGIN</span>
                <span v-else>Logging in…</span>
            </button>
        </form>

        <div 
            v-if="formError"
            class="form-error" 
            aria-live="assertive"
            tabindex="-1"
            ref="formErrorRef"
            >
            <span class="error-message">{{ formError }}</span>
        </div>
    
    </div>
</template>

<script setup lang="ts"> 
    import { ref, nextTick } from 'vue';
    import { useAuthStore } from '../stores/auth';
    import { useRouter } from 'vue-router';

    const router = useRouter()
    const isLoading = ref(false)
    const usernameError = ref('')
    const passwordError = ref('')
    const formError = ref('')

    const auth = useAuthStore()
    const username = ref<string>('')
    const password = ref<string>('')

    const formErrorRef = ref<HTMLDivElement | null>(null)

    async function onSubmit() {

        usernameError.value = ''
        passwordError.value = ''

        const u = username.value.trim()
        const p = password.value.trim()

        if (!u) usernameError.value = "Username must be filled"
        if (!p) passwordError.value = "Password must be filled"
        if (usernameError.value || passwordError.value) return

        
        try {
            isLoading.value = true
            await auth.login(u, p) // eger hata varsa throw da atilan catche düser
            router.push({name: 'board'})
        } catch (error: any) {
            if (error.message === 'invalid_credentials') {
                formError.value =  "Invalid username or password"
                await nextTick()
                formErrorRef.value?.focus()
            } else {
                formError.value = 'Unexpected error, please try again'
            }


        } finally {
            isLoading.value = false
        }

       }
        

</script>