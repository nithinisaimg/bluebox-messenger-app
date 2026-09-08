import type { BluetoothDevice } from "./BluetoothTypes";

export interface BluetoothService {
  initialize(): Promise<void>;
  requestPermissions(): Promise<boolean>;
  scanDevices(onDeviceDiscovered?: (device: BluetoothDevice) => void): Promise<BluetoothDevice[]>;
  connect(deviceId: string): Promise<void>;
  disconnect(deviceId: string): Promise<void>;
}

