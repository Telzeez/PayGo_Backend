/**
 * A meter is considered online while its last authenticated heartbeat is
 * no more than 15 seconds old. Firmware normally reports every 5 seconds,
 * leaving room for network jitter and transient HTTPS retries.
 */
export const HEARTBEAT_TTL_MS = 15_000;

export function isHeartbeatFresh(lastSeenAt: string | Date | null | undefined, now = Date.now()): boolean {
  if (!lastSeenAt) return false;
  const lastSeenMs = new Date(lastSeenAt).getTime();
  const ageMs = now - lastSeenMs;
  return Number.isFinite(lastSeenMs) && ageMs >= 0 && ageMs <= HEARTBEAT_TTL_MS;
}

export function getEffectiveDeviceStatus(
  status: string | null | undefined,
  lastSeenAt: string | Date | null | undefined
): 'ONLINE' | 'OFFLINE' {
  return status === 'ONLINE' && isHeartbeatFresh(lastSeenAt) ? 'ONLINE' : 'OFFLINE';
}
