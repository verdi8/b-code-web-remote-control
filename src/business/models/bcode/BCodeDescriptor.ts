export type BCodeDescriptor = {
  specVersion: string;
  code: string;
  productLine: string;
  model: string;
  version: string;
  codename: string;
  description: string;
  website?: string;
  image?: string;
  software: {
    firmware: string;
  };
  hardware: {
    processor: string;
    memory: string;
    connectivity: string[];
    power: string;
    sensors: string[];
  };
  capabilities: {
    displays: TriggerableCapability[];
    sounds: TriggerableCapability[];
    gestures: TriggerableCapability[];
    actions: TriggerableCapability[];
    movements?: {
      translation?: {
        units: {
          label: string;
          min: number;
          max: number;
          step: number;
          default: number;
        };
        directions?: string[];
      };
      rotation?: {
        units: {
          label: string;
          min: number;
          max: number;
          step: number;
          default: number;
        };
      };
    };
  };
};


export interface TriggerableCapability {
  name: string
  code: number
  tags: string[]
}
