<script lang="ts" setup>
import TriggerCard from './TriggerCard.vue'
import { useStateStore } from '@/ui/stores/state'

const stateStore = useStateStore();

</script>

<template>
    <TriggerCard v-for="triggerable in stateStore.triggerables" :triggerable="triggerable" :key="triggerable.toKey()" />
</template>
