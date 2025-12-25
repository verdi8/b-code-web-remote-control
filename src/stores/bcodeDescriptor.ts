import { defineStore } from 'pinia'
import { ref } from 'vue'
import bcodeDescriptor from '../../descriptors/o4.yaml'

/**
 * Pinia store for managing the b-code descriptor.
 */
export const bcodeDescriptorStore = defineStore('bcodeDescriptor', () => {
  return ref(bcodeDescriptor);
});