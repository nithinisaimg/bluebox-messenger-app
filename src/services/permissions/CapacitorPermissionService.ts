import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import { BleClient } from "@capacitor-community/bluetooth-le";
import type { PermissionService, PermissionState } from "./PermissionService";

const browserGrantedState: PermissionState = {
  bluetooth: true,
  nearby: true,
  files: true,
  notifications: true,
};

const defaultNativeState: PermissionState = {
  bluetooth: false,
  nearby: false,
  files: true,
  notifications: false,
};

export class CapacitorPermissionService implements PermissionService {
  async checkPermissions(): Promise<PermissionState> {
    if (!Capacitor.isNativePlatform()) {
      return browserGrantedState;
    }

    const notificationStatus = await LocalNotifications.checkPermissions();

    return {
      ...defaultNativeState,
      notifications: notificationStatus.display === "granted",
    };
  }

  async requestBluetoothPermissions(): Promise<boolean> {
    if (!Capacitor.isNativePlatform()) return true;

    await BleClient.initialize({
      androidNeverForLocation: true,
    });

    return true;
  }

  async requestNearbyPermissions(): Promise<boolean> {
    return this.requestBluetoothPermissions();
  }

  async requestFilePermissions(): Promise<boolean> {
    return true;
  }

  async requestNotificationPermissions(): Promise<boolean> {
    if (!Capacitor.isNativePlatform()) return true;

    const result = await LocalNotifications.requestPermissions();
    return result.display === "granted";
  }
}
