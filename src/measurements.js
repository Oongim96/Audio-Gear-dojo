// Two synthetic curves sampled at the same frequencies. Neither is product data.
export const response = [
  // Hz, reference dB, sample dB
  [20, 4, 2],
  [40, 4, 5],
  [60, 3.5, 7],
  [100, 3, 8],
  [200, 1, 4],
  [400, 0, 1],
  [600, 0, -1],
  [1000, 0, 0],
  [1500, 2, 1],
  [2000, 5, 2],
  [3000, 9, 5],
  [4000, 7, 5],
  [5000, 5, 6],
  [6000, 3, 6],
  [8000, 2, 8],
  [10000, 0, -3],
  [12000, -2, -6],
  [16000, -4, -2],
  [20000, -6, -9],
];

export function sinadFromPercent(percent) {
  return -20 * Math.log10(percent / 100);
}

export function voltageLoss(source, load) {
  return 20 * Math.log10(load / (load + source));
}

export function axialMode(length, order) {
  return (343 * order) / (2 * length);
}
