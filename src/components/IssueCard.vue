<template>
    <dialog class="base-dialog issue-card-dialog" ref="dlg" @close="emit('close')" aria-labelledby="dialog-title"  aria-modal="true">
        <header><h3 id="dialog-title">Edit Issue</h3></header>
        <section>
            <label for="title">Title:</label>
            <input id="title" ref="titleInput" v-model="form.title" />
            
            <label for="priority">Priority:</label>
            <select id="priority" v-model="form.priority">
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>
            
            <label for="status">Status:</label>
            <select id="status" v-model="form.status">
                <option value="backlog">Backlog</option>
                <option value="in_progress">In progress</option>
                <option value="done">Done</option>
            </select>

        </section>

        <footer>
            <button @click="emitCancel">Cancel</button>
            <button @click="emitSave">Save</button>
            <button @click="emitDelete">Delete</button>

        </footer>

    </dialog>

</template>

<script setup lang="ts">
    import type { Issue } from '../types/issue';
    import {ref, reactive, watch, nextTick} from 'vue'

    const titleInput = ref<HTMLInputElement | null>(null)

    type Priority = Issue['priority']
    type Status   = Issue['status']

    const dlg = ref<HTMLDialogElement | null>(null)
 
    const props = defineProps<{
        issue: Issue | null,
        isOpen: boolean
    }>()

    const emit = defineEmits<{
        (e: 'close'): void
        (e: 'save', payload: {id: string; title: string; priority: Priority; status: Status}): void
        (e: 'delete', payload: {id: string}): void
    }>()

    const form = reactive<{
        title: string,
        priority: Priority
        status: Status
    }>({
        title: '',
        priority: 'medium',
        status: 'backlog'
    })

    function emitCancel(){
        emit('close')
    }

    function emitSave(){
        if (!props.issue) return
        emit('save', {id: props.issue.id, title: form.title, priority: form.priority, status: form.status})
        emit('close')
    }

    function emitDelete(){
        if (!props.issue) return
        emit('delete', {id: props.issue.id})
        emit('close')
    }

    watch(
        () => props.issue,
        (i) => {
             if (!i) return
            form.title = i.title
            form.priority = i.priority
            form.status = i.status
        }, { immediate: true }
    )


    watch(() => props.isOpen, async (v) => {
        if (v) {
            dlg.value?.showModal()
            await nextTick()
            titleInput.value?.focus()
        } else {
            dlg.value?.close()
        }
    })
</script>