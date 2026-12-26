"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";

export function useCopyAddress(resetMs = 1800) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyAddress = useCallback(
    async (id: string, addressLine: string, label?: string) => {
      try {
        await navigator.clipboard.writeText(addressLine);
        setCopiedId(id);
        toast.success(label ? `Copied ${label} address` : "Address copied");
        setTimeout(() => setCopiedId(null), resetMs);
      } catch {
        toast.error("Could not copy address — tap Open Maps instead.");
      }
    },
    [resetMs],
  );

  return { copiedId, copyAddress };
}
