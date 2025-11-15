<template>
    <dialog class="base-dialog  add-new-issue-dialog" ref="dlg" @close="emit('close')" aria-modal="true" aria-labelledby="dialog-header">
       <header><h3 id="dialog-header" >Add new Issue</h3></header>
        <section>
            <label for="title">Title:</label>
            <input id="title" ref="titleInputRef" placeholder="X is not working..." type="text" v-model="issueTitle"/>

            <label for="priority">Priority:</label>
            <select id="priority" v-model="issueSelectedPriority">
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>
        </section>
        <footer>
            <button @click="emit('close')">Cancel</button>
            <button @click="onSave()">Save</button>
        </footer>
    </dialog>
</template>

<script setup lang="ts">
    import { ref, watch, nextTick } from 'vue'
    import type { Priority } from '../types/issue'

    const dlg = ref<HTMLDialogElement | null>(null)
    const titleInputRef = ref<HTMLInputElement | null>(null)

    const props = defineProps<{
        isOpen: boolean
    }>()

    const emit = defineEmits(['close', 'saveIssue'])
    const issueTitle = ref('')
    const issueSelectedPriority = ref<Priority | ''>('')
    
    function onSave() {
        if (!issueTitle.value.trim()) return //Eğer title boşsa, hiçbir şey yapmadan fonksiyondan çık.
        emit('saveIssue', {title: issueTitle.value, priority: issueSelectedPriority.value})
        emit('close')
    }

    watch(() => props.isOpen, async (v) => {
        if (v) {
            dlg.value?.showModal()
            await nextTick()
            titleInputRef.value?.focus()
        } else { 
            dlg.value?.close()
        }
    
    })
    
</script>