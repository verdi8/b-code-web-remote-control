<script lang="ts" setup>
import { computed, ref } from 'vue'
import { BFormCheckbox, BButton, BCard, BCardText } from 'bootstrap-vue-next'
import { Triggerable } from '@/ui/models/Triggerable'
import { useStateStore } from '@/ui/stores/state'
import { faHeart as faHeartSolid, faPlay } from '@fortawesome/free-solid-svg-icons'
import {  faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const props = defineProps({
  triggerable: {
    type: Triggerable,
    required: true,
  },
})

const stateStore = useStateStore();

const triggerable = ref(props.triggerable);

const isFavoriteVModel = computed({
  get: () => {
    return triggerable.value.favorite
  },
  set: (value: boolean) => {
    stateStore.setFavorite(triggerable.value, value);
  },
})
</script>

<template>
  <BCard no-body class="p-1 mt-1">
    <BCardText>
      <div class="d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-left gap-3">
          <BFormCheckbox v-model="isFavoriteVModel" switch>
            <FontAwesomeIcon :icon="isFavoriteVModel ? faHeartSolid : faHeartRegular"/>
          </BFormCheckbox>
          <h6 class="card-title">{{ triggerable.triggerableCapability.name }}</h6>
        </div>
        <div class="d-flex align-items-right align-items-center">
          <div class="me-4">
            <span class="badge bg-secondary ms-1" v-for="tag in triggerable.triggerableCapability.tags" :key="tag">{{
              tag
            }}</span>
          </div>
          <BButton variant="warning" :disabled="stateStore.deactivated"><FontAwesomeIcon :icon="faPlay"></FontAwesomeIcon></BButton>
        </div>
      </div>
    </BCardText>
  </BCard>
</template>
