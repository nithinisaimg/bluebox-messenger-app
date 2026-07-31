import type { BluetoothService } from "./BluetoothService";
import type { BluetoothDevice } from "./BluetoothTypes";

const mockDevices: BluetoothDevice[] = [
  {
    id: "d1",
    deviceName: "Pixel 9",
    userName: "Marcus",
    address: "B8:27:EB:1A:44:9C",
    signal: "excellent",
    signalBars: 4,
    battery: 82,
    status: "online",
    lastSeen: "now",
    type: "phone",
    avatarInitials: "MC",
    connected: false,
  },
];

export class MockBluetoothService implements BluetoothService {
  async initialize() {}

  async requestPermissions() {
    return true;
  }

  async scanDevices() {
    return mockDevices;
  }

  async connect(deviceId: string) {
    console.log("Mock connect:", deviceId);
  }

  async disconnect(deviceId: string) {
    console.log("Mock disconnect:", deviceId);
  }
}