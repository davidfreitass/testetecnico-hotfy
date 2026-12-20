export type PushPermission = 'granted' | 'denied' | 'undetermined';

// No navegador não oferecemos push.
export async function getPushPermission(): Promise<PushPermission> {
  return 'denied';
}

export async function enablePush(): Promise<boolean> {
  return false;
}
