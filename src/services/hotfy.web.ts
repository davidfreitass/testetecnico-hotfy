// No navegador não há SDK da Hotfy nem push: tudo vira "não faz nada".
export async function initHotfy(): Promise<void> {}

export function attachPush(_navigate: (path: string) => void): () => void {
  return () => undefined;
}

export async function getLaunchPushPath(): Promise<string | null> {
  return null;
}
