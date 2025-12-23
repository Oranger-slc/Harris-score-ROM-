import { MovementConfig, CalculationResult } from '../types';

/**
 * Calculates the score based on piecewise linear segments.
 * logic: Iterates through defined ranges and accumulates points based on the overlap of input degrees with that range.
 */
export const calculateMovementScore = (degrees: number, config: MovementConfig): CalculationResult => {
  let remainingDegrees = degrees;
  let totalScore = 0;
  
  // Logic verification:
  // If input is 60 for flexion (0-45@1.0, 45-90@0.6)
  // Segment 1 (0-45): Full 45 degrees used. 45 * 1.0 = 45 points.
  // Segment 2 (45-90): 60 - 45 = 15 degrees used. 15 * 0.6 = 9 points.
  // Total = 54.

  // We loop through segments defined in constants
  for (const segment of config.segments) {
    const lowerBound = segment.min;
    const upperBound = segment.max;
    
    // Calculate overlap
    const overlapStart = Math.max(0, lowerBound);
    const overlapEnd = Math.min(degrees, upperBound);
    const degreesInSegment = Math.max(0, overlapEnd - overlapStart);

    if (degreesInSegment > 0) {
      totalScore += degreesInSegment * segment.factor;
    }
  }

  return {
    degrees,
    indexScore: parseFloat(totalScore.toFixed(2)),
    breakdown: `${totalScore.toFixed(1)}`,
  };
};

export const calculateTotalRomScore = (results: CalculationResult[]): number => {
  const sumIndex = results.reduce((acc, curr) => acc + curr.indexScore, 0);
  // Harris Score ROM max is 5.0. 
  // Based on the provided formula coefficients:
  // Flexion(78) + Abduction(13.5) + ExtRot(6) + Adduction(3) = 100.5
  // 100.5 * 0.05 = 5.025.
  // Standard clinical practice caps this section at 5.0 points.
  const rawScore = sumIndex * 0.05;
  return parseFloat(Math.min(5.0, rawScore).toFixed(2));
};