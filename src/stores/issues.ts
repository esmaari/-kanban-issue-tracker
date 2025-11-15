import { defineStore } from "pinia";
import {ref, computed} from 'vue';
import type { Issue } from "../types/issue";
import { useApi } from "../composables/useApi"; // bütün istekler api üzerinden gidecegi icin import ettik


export const useIssuesStore = defineStore ('issues', () => {

    const issues = ref<Issue[]>([])
    const isLoading = ref(false)
    const errorMessage = ref<string>('')

    const { request } = useApi() // buradan request yapacagiz const olusturduk 
    

    async function fetchIssues() { // async/await olmasi lazim ki catch calissin 
        isLoading.value = true
        errorMessage.value = '' // yeni request icin hata mesajini bosalttik 

        try {
            const data = await request('/issues') // Bearer yoksa useApi 401 → logout
            issues.value = data
        } catch(e: any) {// 401 durumunda useApi zaten logout + redirect yapacak 
            errorMessage.value = 'Failed to load issues'
        } finally {
            isLoading.value = false
        }
    }

    function createIssue(payload: {title: string; priority: Issue['priority']}) {
        const newIssue: Issue = {
            id: crypto.randomUUID(),
            title: payload.title,
            priority: payload.priority,
            status: 'backlog',
            createdAt: new Date().toISOString(),
        }

        issues.value.unshift(newIssue);
    }

    function deleteIssue(id:string) {
        issues.value = issues.value.filter((i) => i.id !== id)
    }

     function updateIssue(payload: {id:string; title:string; priority:Issue['priority'], status:Issue['status']}) {
        issues.value = issues.value.map((i) => {
            return i.id === payload.id ? {...i, ...payload} : i
        })
    }

    return {issues, isLoading, errorMessage, fetchIssues, createIssue, deleteIssue, updateIssue}
})


