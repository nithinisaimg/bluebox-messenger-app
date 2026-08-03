import { useEffect, useMemo, useState } from "react";
import { LocalIdentityService } from "./LocalIdentityService";
import type { BlueBoxIdentity } from "./IdentityTypes";

export function useIdentity() {
  const service = useMemo(() => new LocalIdentityService(), []);
  const [identity, setIdentity] = useState<BlueBoxIdentity | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  async function refreshIdentity() {
    setIsLoading(true);

    try {
      const currentIdentity = await service.getIdentity();
      setIdentity(currentIdentity);
    } finally {
      setIsLoading(false);
    }
  }

  async function updateIdentity(
    updates: Parameters<LocalIdentityService["updateIdentity"]>[0],
  ) {
    const updatedIdentity = await service.updateIdentity(updates);
    setIdentity(updatedIdentity);
    return updatedIdentity;
  }

  useEffect(() => {
    refreshIdentity();
  }, []);

  return {
    identity,
    isLoading,
    updateIdentity,
    refreshIdentity,
  };
}