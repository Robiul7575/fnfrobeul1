export const isLifetimeExpiry = (expiresAt: string) =>
  new Date(expiresAt).getUTCFullYear() === 9999;

export const isInvoiceCreationEnabled = (invoiceEnabled: boolean | null | undefined) =>
  invoiceEnabled !== false;