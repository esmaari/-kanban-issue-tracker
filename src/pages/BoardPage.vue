<template>

    <Header></Header>

    <div class="add-new-issue">
        <button ref="addNewButton" @click="openIssueForm" aria-label="Add new issue">+ Add new</button>
    </div>
    
    <BoardColumn aria-label="Kanban board"/>
    
    <IssueForm 
        :isOpen="openDialog"
        @close="closeIssueForm"
        @saveIssue="saveIssue"
    >
    </IssueForm>
</template>

<script setup lang="ts">
    import BoardColumn from '../components/BoardColumn.vue';
    import IssueForm from '../components/IssueForm.vue';
    import Header from '../components/Header.vue';
    
    import { ref, nextTick } from 'vue'
    import { useIssuesStore } from '../stores/issues';

    const addNewButton = ref<HTMLButtonElement | null>(null)

    const openDialog = ref(false)
    const store = useIssuesStore()

    function openIssueForm() {
        openDialog.value = true
    }

    function closeIssueForm() {
        openDialog.value = false
        nextTick(() => addNewButton.value?.focus())
    }

    function saveIssue(payload: {title: string; priority: 'high'|'medium'|'low'}) {
        closeIssueForm()
        store.createIssue(payload)
    }
</script>