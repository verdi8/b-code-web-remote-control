<script lang="ts" setup>
import { BContainer, BRow, BCol, BButton, BFormSpinbutton } from 'bootstrap-vue-next'
import { useStateStore } from '@/ui/stores/state'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faCaretDown, faCaretLeft, faCaretRight, faCaretUp, faSquare, faUpDownLeftRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const stateStore = useStateStore()

const icons: {icon: IconDefinition, iconRotateBy : string}[][] = [
  [{ icon: faCaretUp, iconRotateBy: "-45deg"}, { icon: faCaretUp, iconRotateBy: "0deg"}, { icon: faCaretUp, iconRotateBy: "45deg"}],
  [{ icon: faCaretLeft, iconRotateBy: "0deg"}, { icon: faSquare, iconRotateBy: "0deg"}, { icon: faCaretRight, iconRotateBy: "0deg"}],
  [{ icon: faCaretDown, iconRotateBy: "65deg"}, { icon: faCaretDown, iconRotateBy: "0deg"}, { icon: faCaretDown, iconRotateBy: "-45deg"}],
]

</script>

<template>
  <BContainer fluid class="d-flex flex-column align-items-center">
    <div class="d-flex align-items-center">
      <FontAwesomeIcon :icon="faUpDownLeftRight" class="me-2" />
      Translation
    </div>
    <BContainer fluid>
      <BRow v-for="(row, rowIndex) in icons" :key="'row-' + rowIndex">
        <BCol v-for="(movement, colIndex) in row" :key="'col-' + rowIndex + '-' + colIndex" class="g-2">
          <div class="ratio ratio-1x1">
            <BButton variant="warning" :disabled="stateStore.deactivated">
              <FontAwesomeIcon :icon=movement.icon rotate-by :style="[{'--fa-rotate-angle': movement.iconRotateBy }]"/>
            </BButton>
          </div>
        </BCol>
      </BRow>
    </BContainer>
    <BFormSpinbutton
      v-model="stateStore.translationUnitCurrent"
      size="lg"
      :min="stateStore.translationUnitMin"
      :max="stateStore.translationUnitMax"
      :step="stateStore.translationUnitStep"
      class="mt-2 text-center"
    />
    <span class="text-muted">{{ stateStore.translationUnitLabel }}</span>
  </BContainer>
</template>
