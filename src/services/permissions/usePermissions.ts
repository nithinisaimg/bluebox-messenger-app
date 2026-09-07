import { useEffect, useMemo, useState } from "react";
import { CapacitorPermissionService } from "./CapacitorPermissionService";
import type { PermissionKey, PermissionState } from "./PermissionService";

const initialState: PermissionState = {
  bluetooth: false,
  nearby: false,
  files: false,
  notifications: false,
};

export function usePermissions() {
  const service = useMemo(() => new CapacitorPermissionService(), []);
  const [permissions, setPermissions] = useState<PermissionState>(initialState);
  const [isRequesting, setIsRequesting] = useState<PermissionKey | null>(null);

  const allGranted = Object.values(permissions).every(Boolean);

  async function refreshPermissions() {
    const currentPermissions = await service.checkPermissions();
    setPermissions(currentPermissions);
  }

  async function requestPermission(permission: PermissionKey) {
    setIsRequesting(permission);

    try {
      const granted =
        permission === "bluetooth"
          ? await service.requestBluetoothPermissions()
          : permission === "nearby"
            ? await service.requestNearbyPermissions()
            : permission === "files"
              ? await service.requestFilePermissions()
              : await service.requestNotificationPermissions();

      setPermissions((current) => ({
        ...current,
        [permission]: granted,
      }));
    } finally {
      setIsRequesting(null);
    }
  }

  useEffect(() => {
    refreshPermissions();
  }, []);

  return {
    permissions,
    allGranted,
    isRequesting,
    requestPermission,
    refreshPermissions,
  };
}
