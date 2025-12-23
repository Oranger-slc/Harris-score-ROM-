import { MovementType, MovementConfig } from './types';

export const MOVEMENT_CONFIGS: MovementConfig[] = [
  {
    id: MovementType.Flexion,
    label: '前屈 (Flexion)',
    description: '0~45°×1.0; 45~90°×0.6; 90~110°×0.3; >110°×0',
    maxInput: 140,
    segments: [
      { min: 0, max: 45, factor: 1.0 },
      { min: 45, max: 90, factor: 0.6 },
      { min: 90, max: 110, factor: 0.3 },
      { min: 110, max: 999, factor: 0.0 },
    ],
  },
  {
    id: MovementType.Abduction,
    label: '外展 (Abduction)',
    description: '0~15°×0.8; 15~20°×0.3; >20°×0',
    maxInput: 60,
    segments: [
      { min: 0, max: 15, factor: 0.8 },
      { min: 15, max: 20, factor: 0.3 },
      { min: 20, max: 999, factor: 0.0 },
    ],
  },
  {
    id: MovementType.ExtRotation,
    label: '伸展外旋 (Ext. Rotation)',
    description: '0~15°×0.4; >15°×0',
    maxInput: 60,
    segments: [
      { min: 0, max: 15, factor: 0.4 },
      { min: 15, max: 999, factor: 0.0 },
    ],
  },
  {
    id: MovementType.IntRotation,
    label: '伸展内旋 (Int. Rotation)',
    description: '系数总是 0',
    maxInput: 60,
    segments: [
      { min: 0, max: 999, factor: 0.0 },
    ],
  },
  {
    id: MovementType.Adduction,
    label: '内收 (Adduction)',
    description: '0~15°×0.2; >15°×0',
    maxInput: 40,
    segments: [
      { min: 0, max: 15, factor: 0.2 },
      { min: 15, max: 999, factor: 0.0 },
    ],
  },
];

export const TOTAL_MULTIPLIER = 0.05;