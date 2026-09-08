import type { BluetoothService } from "./BluetoothService";
import type { BluetoothDevice } from "./BluetoothTypes";

export class MockBluetoothService implements BluetoothService {
  async initialize(): Promise<void> {}

  async requestPermissions(): Promise<boolean> {
    return true;
  }

  async scanDevices(
    _onDeviceDiscovered?: (device: BluetoothDevice) => void,
  ): Promise<BluetoothDevice[]> {
    // Non-native preview: No mock users or mock devices.
    // Simulates the BLE frequency scan sweep duration then returns only real detected devices.
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return [];
  }

  async connect(deviceId: string): Promise<void> {
    console.log("Connect to Bluetooth device:", deviceId);
  }

  async disconnect(deviceId: string): Promise<void> {
    console.log("Disconnect from Bluetooth device:", deviceId);
  }
}


