import type { BCodeDescriptor } from "@/business/models/bcode/BCodeDescriptor";
import bcodeDescriptor from "../../../descriptors/o4.yaml";

let instance: BCodeDescriptorService | null = null;

/**
 * Hook to use the BCodeDescriptorService.
 * @returns The BCodeDescriptorService instance.
 */
export function useBCodeDescriptorService() : BCodeDescriptorService {
  if (instance === null) {
    instance = new BCodeDescriptorService();
  }
  return instance;
}

/**
 * Service for loading BCodeDescriptor data.
 */
export class BCodeDescriptorService {

  /**
   * Loads a BCodeDescriptor.
   * @returns A promise that resolves to a BCodeDescriptor.
   */
  loadDescriptor(): BCodeDescriptor {
    // Placeholder implementation, replace with actual logic to load the descriptor.
    return bcodeDescriptor;
  }
}
