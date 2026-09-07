import { Capacitor } from "@capacitor/core";
import { BleClient, type ScanResult } from "@capacitor-community/bluetooth-le";
import type { BluetoothService } from "./BluetoothService";
import type { BluetoothDevice } from "./BluetoothTypes";

function signalFromRssi(rssi?: number) {
  if (rssi == null) return { signal: "fair" as const, signalBars: 2 };
  if (rssi >= -55) return { signal: "excellent" as const, signalBars: 4 };
  if (rssi >= -70) return { signal: "good" as const, signalBars: 3 };
  if (rssi >= -85) return { signal: "fair" as const, signalBars: 2 };
  return { signal: "weak" as const, signalBars: 1 };
}

function getDeviceName(result: ScanResult) {
  return result.device.name || result.localName || "Unknown BLE Device";
}

function isBlueBoxDevice(deviceName: string) {
  return deviceName.trim().toLowerCase().startsWith("bluebox");
}

function mapScanResult(result: ScanResult): BluetoothDevice {
  const deviceName = getDeviceName(result);
  const signal = signalFromRssi(result.rssi);

  return {
    id: result.device.deviceId,
    deviceName,
    userName: deviceName,
    address: result.device.deviceId,
    signal: signal.signal,
    signalBars: signal.signalBars,
    battery: 0,
    status: "online",
    lastSeen: "now",
    type: "phone",
    avatarInitials: deviceName.slice(0, 2).toUpperCase(),
    connected: false,
  };
}

export class CapacitorBluetoothService implements BluetoothService {
  async initialize(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;

    await BleClient.initialize({
      androidNeverForLocation: true,
    });
  }

  async requestPermissions(): Promise<boolean> {
    await this.initialize();
    return true;
  }

  async scanDevices(): Promise<BluetoothDevice[]> {
    if (!Capacitor.isNativePlatform()) return [];

    await this.initialize();

    const devicesById = new Map<string, BluetoothDevice>();

    await BleClient.requestLEScan(
      {
        allowDuplicates: false,
      },
      (result) => {
        const deviceName = getDeviceName(result);

        if (!isBlueBoxDevice(deviceName)) {
          return;
        }

        const device = mapScanResult(result);
        devicesById.set(device.id, device);
      },
    );

    await new Promise((resolve) => window.setTimeout(resolve, 12000));
    await BleClient.stopLEScan();

    return Array.from(devicesById.values());
  }

  async connect(deviceId: string): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;

    await BleClient.connect(deviceId);
  }

  async disconnect(deviceId: string): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;

    await BleClient.disconnect(deviceId);
  }
}
