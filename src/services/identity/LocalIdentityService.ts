import type { IdentityService } from "./IdentityService";
import type { BlueBoxIdentity } from "./IdentityTypes";
import { DEFAULT_AVATAR_ID } from "./avatarPresets";

const STORAGE_KEY = "bluebox.identity";

function createDefaultIdentity(): BlueBoxIdentity {
  const now = new Date().toISOString();
  const id =
    globalThis.crypto?.randomUUID?.() ??
    `bluebox-${Date.now()}-${Math.random().toString(16).slice(2)}`;

  return {
    id,
    displayName: "BlueBox User",
    bluetoothName: `BlueBox-${id.slice(0, 4)}`,
    status: "Available offline",
    avatarId: DEFAULT_AVATAR_ID,
    createdAt: now,
    updatedAt: now,
  };
}

export class LocalIdentityService implements IdentityService {
  async getIdentity(): Promise<BlueBoxIdentity> {
    const rawIdentity = localStorage.getItem(STORAGE_KEY);

    if (rawIdentity) {
      const parsed = JSON.parse(rawIdentity) as BlueBoxIdentity;
      if (!parsed.avatarId) {
        parsed.avatarId = DEFAULT_AVATAR_ID;
      }
      return parsed;
    }

    const identity = createDefaultIdentity();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(identity));
    return identity;
  }

  async updateIdentity(
    updates: Partial<Omit<BlueBoxIdentity, "id" | "createdAt" | "updatedAt">>,
  ): Promise<BlueBoxIdentity> {
    const currentIdentity = await this.getIdentity();

    const updatedIdentity: BlueBoxIdentity = {
      ...currentIdentity,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedIdentity));
    return updatedIdentity;
  }
}
