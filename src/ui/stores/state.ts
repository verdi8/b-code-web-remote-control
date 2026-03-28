import { defineStore } from 'pinia'
import { Triggerable } from '../models/Triggerable'
import { useTriggerableService } from '../services/TriggerableService'
import { TriggerableType } from '../models/TriggerableType'
import { useBCodeDescriptorService } from '@/business/services/BCodeDescriptorService'
import type { BCodeDescriptor } from '@/business/models/bcode/BCodeDescriptor'

const triggerableService = useTriggerableService()
const bCodeDescriptorService = useBCodeDescriptorService()

export type State = {
  bCodeDescriptor: BCodeDescriptor | null;

  lockedControls: boolean;
  helpMode: boolean;
  advancedMode: boolean;

  // Robot info
  robotName: string;

  // Triggers selection state
  selectedFavoriteOnly: boolean;
  selectedTriggerableType: TriggerableType;
  selectedTags: string[];


  // Movement settings
  translationUnitLabel: string;
  translationUnitCurrent: number;
  translationUnitMin: number;
  translationUnitMax: number;
  translationUnitStep: number;
};

const DEFAULT_STATE: State = {
  bCodeDescriptor: null,

  lockedControls: false,
  helpMode: false,
  advancedMode: false,

  // Robot info
  robotName: 'No robot selected',

  // Triggers selection state
  selectedFavoriteOnly: false,
  selectedTriggerableType : TriggerableType.DISPLAY,
  selectedTags : [] as string[],

  // Movement settings
  translationUnitLabel: 'Unit',
  translationUnitCurrent: 0,
  translationUnitMin: 0,
  translationUnitMax: 0,
  translationUnitStep: 0,
}

/**
 * Pinia store for managing global application state.
 */
export const useStateStore = defineStore('state', {
  state: (): State => {
    const state = DEFAULT_STATE;
    reloadState(state);
    return state;
  },

  actions: {
    selectTriggerableType(triggerableType: TriggerableType) {
      this.selectedTriggerableType = triggerableType
    },

    toggleTagSelection(tag: string) {
      const index = this.selectedTags.indexOf(tag)
      if (index === -1) {
        this.selectedTags.push(tag)
      } else {
        this.selectedTags.splice(index, 1)
      }
    },

    setFavorite(triggerable: Triggerable, favorite: boolean) {
      triggerableService.setFavorite(triggerable, favorite)
    },

    reload() {
      reloadState(this);
    }

  },

  getters: {
    triggerableTypes(): TriggerableType[] {
      return triggerableService.getTriggerableTypes()
    },

    triggerables(state): Triggerable[] {
      return triggerableService.getTriggerables(state.selectedTriggerableType, state.selectedFavoriteOnly, state.selectedTags)
    },

    availableTagsForType(state): string[] {
      const tags = triggerableService.getTags(state.selectedTriggerableType, state.selectedFavoriteOnly)
      return tags;
    },

    availableTags(state): string[] {
      const tags = triggerableService.getTags(state.selectedTriggerableType, state.selectedFavoriteOnly, state.selectedTags)
      return tags;
    },

    deactivated(state): boolean {
      return state.lockedControls
    }

  }
})

function reloadState(state: State) {
  const bCodeDescriptor = bCodeDescriptorService.loadDescriptor();
  state.bCodeDescriptor = bCodeDescriptor;
  state.lockedControls = false;
  state.helpMode = false;

  const translationCapabilities = bCodeDescriptor.capabilities?.movements?.translation;
  if(translationCapabilities) {
    state.translationUnitLabel = translationCapabilities.units.label;
    state.translationUnitMin = translationCapabilities.units.min;
    state.translationUnitMax = translationCapabilities.units.max;
    state.translationUnitStep = translationCapabilities.units.step;
    state.translationUnitCurrent = translationCapabilities.units.default;
  } else {
    state.translationUnitLabel = DEFAULT_STATE.translationUnitLabel;
    state.translationUnitMin = DEFAULT_STATE.translationUnitMin;
    state.translationUnitMax = DEFAULT_STATE.translationUnitMax;
    state.translationUnitStep = DEFAULT_STATE.translationUnitStep;
    state.translationUnitCurrent = DEFAULT_STATE.translationUnitCurrent;
  }

  state.selectedTriggerableType = triggerableService.getTriggerableTypes()[0] || DEFAULT_STATE.selectedTriggerableType
  state.selectedFavoriteOnly = false;
  state.selectedTags = [];
}

