import { useEffect, useMemo, useState } from "react";
import type { BluetoothDevice } from "./BluetoothTypes";
import { MockBluetoothService } from "./MockBluetoothService";

export function useBluetooth() {
  const service = useMemo(() => new MockBluetoothService(), []);
  const [devices, setDevices] = useState<BluetoothDevice[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  async function scanDevices() {
    setIsScanning(true);

    try {
      await service.initialize();
      const nearbyDevices = await service.scanDevices();
      setDevices(nearbyDevices);
    } finally {
      setIsScanning(false);
    }
  }

  async function connectDevice(deviceId: string) {
    await service.connect(deviceId);
  }

  useEffect(() => {
    scanDevices();
  }, []);

  return {
    devices,
    isScanning,
    scanDevices,
    connectDevice,
  };
}