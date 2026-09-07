export type PermissionKey = "bluetooth" | "nearby" | "files" | "notifications";

export type PermissionState = Record<PermissionKey, boolean>;

export interface PermissionService {
  checkPermissions(): Promise<PermissionState>;
  requestBluetoothPermissions(): Promise<boolean>;
  requestNearbyPermissions(): Promise<boolean>;
  requestFilePermissions(): Promise<boolean>;
  requestNotificationPermissions(): Promise<boolean>;
}
