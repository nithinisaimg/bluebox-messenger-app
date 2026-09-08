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

function inferDeviceType(name: string): BluetoothDevice["type"] {
  const n = name.toLowerCase();
  if (n.includes("watch") || n.includes("band") || n.includes("fit")) return "watch";
  if (n.includes("buds") || n.includes("pod") || n.includes("head") || n.includes("wh-") || n.includes("audio") || n.includes("airpod")) return "headphones";
  if (n.includes("tab") || n.includes("pad")) return "tablet";
  if (n.includes("mac") || n.includes("book") || n.includes("pc") || n.includes("laptop")) return "laptop";
  return "phone";
}

function estimateDistance(rssi?: number): string {
  if (rssi == null) return "~2.0 m";
  // Empirical BLE log-distance path loss formula: d = 10 ^ ((Measured Power - RSSI) / (10 * N))
  // With Measured Power ~ -59 dBm at 1 meter, path loss exponent N ~ 2.2
  const distance = Math.pow(10, (-59 - rssi) / (10 * 2.2));
  if (distance < 0.5) return "< 0.5 m";
  if (distance > 25) return "> 20 m";
  return `~${distance.toFixed(1)} m`;
}

function mapScanResult(result: ScanResult): BluetoothDevice {
  const rawName = getDeviceName(result);
  const isBlueBox = isBlueBoxDevice(rawName);
  const deviceName = rawName === "Unknown BLE Device" && result.device.deviceId
    ? `BLE Device (${result.device.deviceId.slice(-5)})`
    : rawName;
  const userName = isBlueBox
    ? rawName.replace(/^bluebox\s*[-:_]?\s*/i, "") || "BlueBox Peer"
    : deviceName;
  const signal = signalFromRssi(result.rssi);
  const type = inferDeviceType(deviceName);
  const initials = userName
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "BT";

  return {
    id: result.device.deviceId,
    deviceName,
    userName,
    address: result.device.deviceId,
    signal: signal.signal,
    signalBars: signal.signalBars,
    battery: 85,
    status: "online",
    lastSeen: "just now",
    type,
    avatarInitials: initials,
    connected: false,
    bluetoothOn: true,
    isBlueBox,
    rssi: result.rssi ?? -70,
    distanceEstimate: estimateDistance(result.rssi),
    frequency: "2.4 GHz BLE",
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

  async scanDevices(
    onDeviceDiscovered?: (device: BluetoothDevice) => void,
  ): Promise<BluetoothDevice[]> {
    if (!Capacitor.isNativePlatform()) return [];

    await this.initialize();

    const devicesById = new Map<string, BluetoothDevice>();

    try {
      await BleClient.requestLEScan(
        {
          allowDuplicates: false,
        },
        (result) => {
          const device = mapScanResult(result);
          const isNew = !devicesById.has(device.id);
          devicesById.set(device.id, device);

          if (isNew && onDeviceDiscovered) {
            onDeviceDiscovered(device);
          }
        },
      );

      // Scan for 10 seconds while streaming devices in real-time
      await new Promise((resolve) => window.setTimeout(resolve, 10000));
    } finally {
      try {
        await BleClient.stopLEScan();
      } catch {
        // Ignore stopLEScan error if already stopped
      }
    }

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
