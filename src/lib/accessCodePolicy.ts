export const isLifetimeExpiry = (expiresAt: string) =>
  new Date(expiresAt).getUTCFullYear() === 9999;