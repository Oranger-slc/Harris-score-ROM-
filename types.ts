export enum MovementType {
  Flexion = 'flexion',
  Abduction = 'abduction',
  ExtRotation = 'extRotation',
  IntRotation = 'intRotation',
  Adduction = 'adduction'
}

export interface RangeSegment {
  min: number; // Start of range (exclusive after first segment)
  max: number; // End of range (inclusive)
  factor: number; // Multiplier
}

export interface MovementConfig {
  id: MovementType;
  label: string;
  description: string; // The formula text
  maxInput: number; // For slider cap
  segments: RangeSegment[];
}

export interface CalculationResult {
  degrees: number;
  indexScore: number;
  breakdown: string;
}

export type RomState = Record<MovementType, number>;