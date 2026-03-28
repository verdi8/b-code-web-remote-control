<script lang="ts" setup>
import {
  BButton,
  BFormInput,
  BFormCheckbox,
  BNavbar,
  BNavbarBrand,
  BNavbarToggle,
  BNavForm,
  BCollapse,
} from 'bootstrap-vue-next'
import { useStateStore } from '@/ui/stores/state'
import { faLock, faLockOpen, faRefresh } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

const stateStore = useStateStore();
const { bCodeDescriptor } = storeToRefs(stateStore);

const robotLabel = computed(() => {
  return bCodeDescriptor.value?.productLine + ' / ' + bCodeDescriptor.value?.model
})

const inputSize = computed(() => robotLabel.value?.length || 1);

</script>

<template>
  <BNavbar toggleable="lg" variant="secondary-subtle" style="height: 5vh">
    <BNavbarBrand href="#navbar-overview">
      <h1><code>b-code</code><small class="ms-1 text-body-secondary">web app remote control</small></h1>
    </BNavbarBrand>
    <BNavbarToggle target="nav-collapse" />
    <BCollapse id="nav-collapse" is-nav>
      <BNavForm class="mx-auto">
        <BFormInput disabled v-model="robotLabel"></BFormInput>
        <BButton variant="outline-secondary" size="sm" class="ms-1">...</BButton>
        <BButton v-on:click="stateStore.reload" variant="outline-secondary" size="sm" class="ms-1"><FontAwesomeIcon :icon="faRefresh"></FontAwesomeIcon></BButton>
      </BNavForm>
      <BNavForm class="d-flex">
        <BFormCheckbox class="me-3" v-model="stateStore.lockedControls" switch><FontAwesomeIcon :icon="stateStore.lockedControls ? faLock : faLockOpen"/>Lock controls</BFormCheckbox>
        <BFormCheckbox class="me-3" v-model="stateStore.advancedMode" switch>Advanced mode</BFormCheckbox>
        <BFormCheckbox v-model="stateStore.helpMode" switch>Help mode</BFormCheckbox>
      </BNavForm>
    </BCollapse>
  </BNavbar>
</template>
