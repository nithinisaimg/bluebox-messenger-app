import type { BluetoothService } from "./BluetoothService";
import type { BluetoothDevice } from "./BluetoothTypes";

export class MockBluetoothService implements BluetoothService {
  async initialize() {}

  async requestPermissions() {
    return true;
  }

  async scanDevices(): Promise<BluetoothDevice[]> {
    // Web / preview BLE simulation: returns empty unless devices are broadcasting
    await new Promise((resolve) => setTimeout(resolve, 800));
    return [];
  }

  async connect(deviceId: string) {
    console.log("Mock connect:", deviceId);
  }

  async disconnect(deviceId: string) {
    console.log("Mock disconnect:", deviceId);
  }
}
