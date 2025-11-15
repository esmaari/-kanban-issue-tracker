<template>
    <section class="board-column" v-bind="$attrs">
        <FilterBar @search="searchIssues" @filter="filterIssues"/>

        <IssueCard 
            :isOpen="openIssueCardDialog"
            :issue="currentIssue"
            @close="openIssueCardDialog = false"
            @save="handleSave"
            @delete="handleDelete"
        />

        <div class="issues-column-container">
            <section class="issues-column" aria-labelledby="backlog-title">
                <h2 id="backlog-title">BACKLOG</h2>
                <ul class="issue-list">
                    <li v-for="issue in backlog" :key="issue.id">
                        <button class="issue-title" @click="openIssueCard(issue)" aria-label="Open issue {{ issue.title }}">{{ issue.title }}</button> 
                    </li>

                </ul>
            </section>

            <section class="issues-column" aria-labelledby="inprogress-title">
                <h2 id="inprogress-title">IN PROGRESS</h2>
                <ul class="issue-list">
                    <li v-for="issue in inProgress" :key="issue.id">
                        <button class="issue-title" @click="openIssueCard(issue)" aria-label="Open issue {{ issue.title }}">{{ issue.title }}</button> 
                    </li>

                </ul>
            </section>

            <section class="issues-column" aria-labelledby="done-title">
                <h2 id="done-title">DONE</h2>
                <ul class="issue-list">
                    <li v-for="issue in done" :key="issue.id">
                        <button class="issue-title" @click="openIssueCard(issue)" aria-label="Open issue {{ issue.title }}">{{ issue.title }}</button> 
                    </li>
                </ul>
            </section>
          
        
        </div>
        
    </section>
</template>

<script setup lang="ts">
    import FilterBar from '../components/FilterBar.vue';
    import IssueCard from '../components/IssueCard.vue';

    import { useIssuesStore } from '../stores/issues';
    import {ref, computed, onMounted} from 'vue'
    import type { Issue } from '../types/issue';

    defineOptions({
        inheritAttrs: true // aria-label i alabilmesi icin 
    })
    
    const store = useIssuesStore()

    const openIssueCardDialog = ref(false)

    const currentIssue = ref<Issue | null>(null)

    const searchTerm = ref('')
    const selectedPriority = ref('')

    const filteredIssues = computed(() => {
        return store.issues.filter((i) => {
            const matchesPriority = 
            selectedPriority.value === "" || !selectedPriority || i.priority === selectedPriority.value
            const matchesSeqarc = !searchTerm || i.title.includes(searchTerm.value)
            return matchesPriority && matchesSeqarc
        })

    })


    const backlog = computed(() => filteredIssues.value.filter(i => i.status === 'backlog'))
    const inProgress = computed(() => filteredIssues.value.filter(i => i.status === 'in_progress'))
    const done = computed(() => filteredIssues.value.filter(i => i.status === 'done'))

    function searchIssues(v: string) {
        searchTerm.value = v
    }

    function filterIssues(v: string) {
         selectedPriority.value = v
    }

    function openIssueCard(issue: Issue) {
        openIssueCardDialog.value = true
        currentIssue.value = issue
    }

    function handleSave(payload: {id:string, title:string, priority:Issue['priority'], status:Issue['status']}) {
       store.updateIssue({
        id: payload.id,
        title: payload.title,
        priority: payload.priority,
        status: payload.status
    })

    }

    function handleDelete(payload: {id:string}) {
        store.deleteIssue(payload.id)
    }

    onMounted(() => {
        if (!store.issues.length) store.fetchIssues() // store da yoksa fetch yap. zaten varsa sayfa yenilense bile gerek kalmaz
    })



</script>