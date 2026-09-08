export type BluetoothSignal = "excellent" | "good" | "fair" | "weak";

export type BluetoothDeviceStatus =
  "online" | "offline" | "connecting" | "connected" | "away" | "busy" | "dnd";

export type BluetoothDeviceType = "phone" | "laptop" | "tablet" | "watch" | "headphones";

export interface BluetoothDevice {
  id: string;
  deviceName: string;
  userName: string;
  address: string;
  signal: BluetoothSignal;
  signalBars: number;
  battery: number;
  status: BluetoothDeviceStatus;
  lastSeen: string;
  type: BluetoothDeviceType;
  avatarInitials: string;
  connected?: boolean;
  connectedSince?: string;
  bluetoothOn?: boolean;
  isBlueBox?: boolean;
  rssi?: number;
  distanceEstimate?: string;
  frequency?: string;
}

