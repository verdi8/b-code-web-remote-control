<script setup lang="ts">
import { getCurrentInstance } from 'vue';
import {BApp, BCol, BRow, BContainer } from 'bootstrap-vue-next';
import TopBar from './components/TopBar.vue';
import BottomBar from './components/BottomBar.vue';
import TriggersPanel from './components/triggers/TriggersPanel.vue';
import MovementsPanel from './components/pads/MovementsPanel.vue';



  const instance = getCurrentInstance();
  const version = instance?.appContext.config.globalProperties.version;


</script>

<template>
  <BApp>
    <TopBar />
    <BContainer fluid class="overflow-auto" style="height: 90vh;">
      <BRow class="d-flex h-100">
        <BCol cols="2">
          <MovementsPanel />
        </BCol>
        <BCol cols="6">
          Sensors
        </BCol>
        <BCol cols="4">
          <TriggersPanel />
        </BCol>
      </BRow>
    </BContainer>

    <BottomBar />
  </BApp>
</template>

<style>
  h2 {
    font-size: 1.5rem;
  }
</style>
