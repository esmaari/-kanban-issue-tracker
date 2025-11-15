<template>
    <div class="filter-container">
        <div class="priority-filter" role="group" aria-label="Filter by priority">
            <label for="priority">Priority:</label>
            <select id="priority" v-model="selectedPriority">
                <option value="">All</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>
        </div>

        <div class="issue-search">
            <form role="search" @submit.prevent="onSearch">
                <label for="search">Search:</label>
                <input id="search" type="text" v-model="searchTerm" placeholder="Setup project...">
                <button type="submit">Search</button>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
    import { ref, watch } from 'vue'
    import type { Priority } from '../types/issue';

    const selectedPriority = ref<Priority | "">('')
    const searchTerm = ref('')

    const emit = defineEmits(['search', 'filter'])

    function onSearch() {
        emit('search', searchTerm.value)
    }

    watch(selectedPriority, (newValue) => {
        emit('filter', newValue)
    })

</script>