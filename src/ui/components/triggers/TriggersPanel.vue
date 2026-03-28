<script lang="ts" setup>
import {
  BContainer,
  BFormRadioGroup,
  BFormCheckbox,
  BButtonGroup,
  BButton,
} from 'bootstrap-vue-next'
import { useStateStore } from '@/ui/stores/state'
import { TriggerableType } from '@/ui/models/TriggerableType'
import TriggerList from './item/TriggerList.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faBolt, faDisplay, faHandPaper, faHeart as faHeartSolid, faTags, faVolumeHigh, type IconDefinition } from '@fortawesome/free-solid-svg-icons'
import {  faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons'

const stateStore = useStateStore()

const typeOptions = stateStore.triggerableTypes.map((type): { text: string; value: TriggerableType; icon: IconDefinition } => {
  let label: string
  let icon: IconDefinition
  switch (type) {
    case TriggerableType.DISPLAY:
      label = 'Display'
      icon = faDisplay
      break
    case TriggerableType.SOUND:
      label = 'Sound'
      icon = faVolumeHigh
      break
    case TriggerableType.GESTURE:
      label = 'Gesture'
      icon = faHandPaper
      break
    case TriggerableType.ACTION:
      label = 'Action'
      icon = faBolt
      break
    default:
      throw new Error(`Unknown TriggerableType: ${type}`)
  }
  return {
    text: label,
    value: type,
    icon: icon,
  }
})
</script>

<template>
  <!-- Triggerable Type selection -->
  <BContainer style="height: 5vh" class="d-flex align-items-center">
    <h2 class="mb-0 me-3">Triggers</h2>
    <BFormRadioGroup
      v-model="stateStore.selectedTriggerableType"
      :options="typeOptions"
      buttons
      button-variant="primary">
      <template #option="{ text, icon }">
        <FontAwesomeIcon :icon="icon" class="me-1"/><span v-html="text"></span>
      </template>
    </BFormRadioGroup>
  </BContainer>

  <!-- Triggerable filters -->
  <BContainer style="height: 5vh" class="d-flex align-items-center">
    <BFormCheckbox v-model="stateStore.selectedFavoriteOnly" switch :reverse="true">
      <FontAwesomeIcon :icon="stateStore.selectedFavoriteOnly ? faHeartSolid : faHeartRegular"/>
    </BFormCheckbox>
    <FontAwesomeIcon :icon="faTags" class="ms-3"/>
    <BButtonGroup aria-label="Tags" class="m-1">
      <BButton
        v-for="tag in stateStore.availableTagsForType"
        :key="tag"
        variant="outline-secondary"
        size="sm"
        @click="stateStore.toggleTagSelection(tag)"
        :pressed="stateStore.selectedTags.includes(tag)"
        :disabled="
          !stateStore.availableTags.includes(tag) && !stateStore.selectedTags.includes(tag)
        "
      >
        {{ tag }}
      </BButton>
    </BButtonGroup>
  </BContainer>

  <!-- Triggerable list -->
  <BContainer style="height: 80vh; overflow-y: auto">
    <TriggerList />
  </BContainer>
</template>
