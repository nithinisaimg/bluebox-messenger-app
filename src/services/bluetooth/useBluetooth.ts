import { Capacitor } from "@capacitor/core";
import { useEffect, useMemo, useState } from "react";
import type { BluetoothDevice } from "./BluetoothTypes";
import { CapacitorBluetoothService } from "./CapacitorBluetoothService";
import { MockBluetoothService } from "./MockBluetoothService";

export function useBluetooth() {
  const service = useMemo(
    () =>
      Capacitor.isNativePlatform()
        ? new CapacitorBluetoothService()
        : new MockBluetoothService(),
    [],
  );

  const [devices, setDevices] = useState<BluetoothDevice[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function scanDevices() {
    setIsScanning(true);
    setError(null);

    try {
      await service.initialize();
      const nearbyDevices = await service.scanDevices();
      setDevices(nearbyDevices);
    } catch (scanError) {
      setError(
        scanError instanceof Error
          ? scanError.message
          : "Unable to scan Bluetooth devices.",
      );
      setDevices([]);
    } finally {
      setIsScanning(false);
    }
  }

  async function connectDevice(deviceId: string) {
    await service.connect(deviceId);

    setDevices((currentDevices) =>
      currentDevices.map((device) =>
        device.id === deviceId
          ? { ...device, connected: true, status: "connected" }
          : device,
      ),
    );
  }

  useEffect(() => {
    scanDevices();
  }, []);

  return {
    devices,
    isScanning,
    error,
    scanDevices,
    connectDevice,
  };
}