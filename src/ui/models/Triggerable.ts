import type { TriggerableCapability } from "@/business/models/bcode/BCodeDescriptor";
import type { TriggerableType } from "./TriggerableType";


/**
 * Class representing a triggerable entity with its capability, type, and favorite status.
 */
export class Triggerable {
  constructor(
    public triggerableCapability: TriggerableCapability,
    public type: TriggerableType,
    public favorite: boolean = false,
  ) {
  }

  /**
   * Generates a unique key for this triggerable instance.
   */
  public toKey(): string {
    return Triggerable.toKey(this.type, this.triggerableCapability);
  }

  /**
   * Generates a unique key for a triggerable based on its type and capability.
   */
  public static toKey(type: TriggerableType, triggerableCapability: TriggerableCapability): string {
    return `${type}-${triggerableCapability.code}`;
  }

}