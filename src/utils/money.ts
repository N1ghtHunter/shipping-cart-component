/** Round to 2 decimal places for display and EGP calculations. */
export function roundMoney(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

export function addMoney(a: number, b: number): number {
  return roundMoney(a + b);
}
