import type { BCodeDescriptor, TriggerableCapability } from '@/business/models/bcode/BCodeDescriptor'
import {
  BCodeDescriptorService,
  useBCodeDescriptorService,
} from '@/business/services/BCodeDescriptorService'
import { TriggerableType } from '../models/TriggerableType'
import { Triggerable } from '../models/Triggerable'
import { FavoriteService, useFavoriteService } from '@/business/services/FavoriteService'

let instance: TriggerableService | null = null

/**
 * Hook to use the TriggerableService.
 * @returns The TriggerableService instance.
 */
export function useTriggerableService(): TriggerableService {
  if (instance === null) {
    instance = new TriggerableService()
  }
  return instance
}

const triggerableProviderByType : { [type in TriggerableType]: (bCodeDescriptor:BCodeDescriptor) => TriggerableCapability[] } = {
  [TriggerableType.DISPLAY]: (bCodeDescriptor:BCodeDescriptor) => bCodeDescriptor.capabilities?.displays,
  [TriggerableType.SOUND]: (bCodeDescriptor:BCodeDescriptor) => bCodeDescriptor.capabilities?.sounds,
  [TriggerableType.GESTURE]: (bCodeDescriptor:BCodeDescriptor) => bCodeDescriptor.capabilities?.gestures,
  [TriggerableType.ACTION]: (bCodeDescriptor:BCodeDescriptor) => bCodeDescriptor.capabilities?.actions,
}

/**
 * Service for loading triggerable entities.
 */
export class TriggerableService {
  /**
   * The singleton instance of TriggerablesService.
   */
  private bCodeDescriptorService: BCodeDescriptorService = useBCodeDescriptorService()

  /**
   * The singleton instance of FavoriteService.
   */
  private favoriteService: FavoriteService = useFavoriteService()

  /**
   * Gets triggerables filtered by type, favorite status, and tags.
   * @param triggerableType The TriggerableType to filter by.
   * @param favoriteOnly Whether to filter by favorite status.
   * @param tags The set of tags to filter by.
   * @returns An array of filtered Triggerable.
   */
  getTriggerables(triggerableType: TriggerableType | null, favoriteOnly : boolean, tags : string[] = []): Triggerable[] {
    let triggerables = this.getAllTriggerables()
    triggerables = triggerables.filter((triggerable) => {
      const matchesType = triggerableType ? triggerable.type === triggerableType : true
      const matchesFavorite = favoriteOnly ? triggerable.favorite : true
      const matchesTags = tags.length > 0
        ? tags.every(tag => triggerable.triggerableCapability.tags.includes(tag))
        : true
      return matchesType && matchesFavorite && matchesTags
    })
    return triggerables
  }

  /**
   * Gets all unique tags from the filtered triggerables.
   * @param triggerableType The TriggerableType to filter by.
   * @param favoriteOnly Whether to filter by favorite status.
   * @returns An array of unique tags.
   */
  getTags(triggerableType: TriggerableType | null, favoriteOnly: boolean, tags : string[] = []): string[] {
    const tagsSet = new Set<string>()
    const triggerables = this.getTriggerables(triggerableType, favoriteOnly, tags)
    triggerables.forEach((triggerable) => {
      triggerable.triggerableCapability.tags.forEach((tag) => {
        tagsSet.add(tag)
      })
    })
    return Array.from(tagsSet).sort()
  }

  /**
   * Gets all available triggerable types if any triggerables of that type exist.
   */
  getTriggerableTypes(): TriggerableType[] {
    const availableTriggerables = this.getAllTriggerables();
    const types = new Set<TriggerableType>()
    availableTriggerables.forEach((triggerable) => {
      types.add(triggerable.type)
    })
    return Array.from(types)
  }

  /**
   * Sets the favorite status of a triggerable.
   * @param triggerable The Triggerable to update.
   * @param favorite The favorite status to set.
   */
  setFavorite(triggerable: Triggerable, favorite: boolean): void {
    const key = triggerable.toKey()
    if (favorite) {
      this.favoriteService.addFavorite(key)
    } else {
      this.favoriteService.removeFavorite(key)
    }
    triggerable.favorite = favorite
  }


  /**
   * Loads all triggerable entities.
   */
  private getAllTriggerables(): Triggerable[] {
    const descriptor = this.bCodeDescriptorService.loadDescriptor()
    let triggerables: Triggerable[] = []
    Object.values(TriggerableType).forEach((type) => {
      const capabilities = triggerableProviderByType[type](descriptor)
      const typeTriggerables = this.toTriggerables(capabilities, type)
      triggerables = triggerables.concat(typeTriggerables)
    })
    return triggerables
  }


  /**
   * Converts an array of TriggerableCapability to an array of Triggerable.
   * @param capabilities The array of TriggerableCapability.
   * @param type The TriggerableType.
   * @returns An array of Triggerable.
   */
  private toTriggerables(capabilities: TriggerableCapability[], type: TriggerableType): Triggerable[] {
    if (!capabilities) {
      return []
    }
    return capabilities.map((capability) => {
      const favorite = this.favoriteService.isFavorite(Triggerable.toKey(type, capability))
      return new Triggerable(capability, type, favorite)
    })
  }
}
