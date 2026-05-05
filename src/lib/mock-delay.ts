export async function simulateLatency(min = 100, max = 400): Promise<void> {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
}

export function simulateError(rate = 0.1): void {
  if (Math.random() < rate) {
    throw new Error('Simulated server error');
  }
}
