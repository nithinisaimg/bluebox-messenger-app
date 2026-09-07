import type { BlueBoxIdentity } from "./IdentityTypes";

export interface IdentityService {
  getIdentity(): Promise<BlueBoxIdentity>;
  updateIdentity(
    updates: Partial<Omit<BlueBoxIdentity, "id" | "createdAt" | "updatedAt">>,
  ): Promise<BlueBoxIdentity>;
}
