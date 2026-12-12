import { supabase } from '@/integrations/supabase/client';
import { isInvoiceCreationEnabled } from '@/lib/accessCodePolicy';

export type InvoiceAccessCheck =
  | { allowed: true }
  | { allowed: false; message: string };

export async function checkInvoiceCreationAccess(): Promise<InvoiceAccessCheck> {
  const code = localStorage.getItem('fnf-access-code')?.trim();
  if (!code) {
    return { allowed: false, message: 'Access password missing. Please re-enter your password.' };
  }

  try {
    const { data, error } = await supabase.functions.invoke('verify-access', {
      body: { code },
    });
    if (error) {
      return { allowed: false, message: 'Could not verify access. Check your connection and try again.' };
    }
    if (data?.ok !== true) {
      return { allowed: false, message: 'Your access password is no longer valid. Please contact the administrator.' };
    }
    if (!isInvoiceCreationEnabled(data.invoiceEnabled)) {
      const mpo = typeof data.label === 'string' && data.label.trim() ? data.label.trim() : 'this MPO';
      return { allowed: false, message: `Invoice creation is turned off for ${mpo}. Please contact the administrator.` };
    }
    return { allowed: true };
  } catch {
    return { allowed: false, message: 'Could not verify access. Check your connection and try again.' };
  }
}