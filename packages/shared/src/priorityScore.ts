export type PriorityScore = number & {
  readonly __brand: "PriorityScore";
};

export function createPriorityScore(value: number): PriorityScore {
  if (!Number.isInteger(value) || value < 0 || value > 100) {
    throw new Error("priorityScore must be an integer between 0 and 100.");
  }

  return value as PriorityScore;
}
