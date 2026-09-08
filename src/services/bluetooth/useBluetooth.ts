import { Capacitor } from "@capacitor/core";
import { useEffect, useMemo, useState } from "react";
import type { BluetoothDevice } from "./BluetoothTypes";
import { CapacitorBluetoothService } from "./CapacitorBluetoothService";
import { MockBluetoothService } from "./MockBluetoothService";

export function useBluetooth() {
  const service = useMemo(
    () =>
      Capacitor.isNativePlatform() ? new CapacitorBluetoothService() : new MockBluetoothService(),
    [],
  );

  const [devices, setDevices] = useState<BluetoothDevice[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function scanDevices() {
    setIsScanning(true);
    setError(null);
    // Keep connected device if any, clear other unconfirmed devices for fresh scan
    setDevices((prev) => prev.filter((d) => d.connected));

    try {
      await service.initialize();
      const nearbyDevices = await service.scanDevices((newDevice) => {
        setDevices((current) => {
          const index = current.findIndex((d) => d.id === newDevice.id);
          if (index >= 0) {
            const updated = [...current];
            updated[index] = { ...updated[index], ...newDevice };
            return updated;
          }
          return [...current, newDevice];
        });
      });

      // Ensure final state matches all discovered devices
      setDevices((current) => {
        const map = new Map<string, BluetoothDevice>();
        current.forEach((d) => map.set(d.id, d));
        nearbyDevices.forEach((d) => map.set(d.id, { ...(map.get(d.id) || {}), ...d }));
        return Array.from(map.values());
      });
    } catch (scanError) {
      setError(
        scanError instanceof Error ? scanError.message : "Unable to scan Bluetooth devices.",
      );
    } finally {
      setIsScanning(false);
    }
  }

  async function connectDevice(deviceId: string) {
    await service.connect(deviceId);

    setDevices((currentDevices) =>
      currentDevices.map((device) =>
        device.id === deviceId ? { ...device, connected: true, status: "connected" } : device,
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
