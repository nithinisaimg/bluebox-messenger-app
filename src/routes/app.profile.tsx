import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Save, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ScreenHeader } from "@/components/bluebox/screen-header";
import { useIdentity } from "@/services/identity/useIdentity";

export const Route = createFileRoute("/app/profile")({
  head: () => ({
    meta: [
      { title: "Profile · BlueBox" },
      {
        name: "description",
        content: "Edit your local BlueBox identity and Bluetooth nickname.",
      },
    ],
  }),
  component: ProfileScreen,
  errorComponent: ProfileError,
});

function ProfileScreen() {
  const { identity, isLoading, updateIdentity } = useIdentity();

  const [displayName, setDisplayName] = useState("");
  const [bluetoothName, setBluetoothName] = useState("");
  const [status, setStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!identity) return;

    setDisplayName(identity.displayName ?? "");
    setBluetoothName(identity.bluetoothName ?? "");
    setStatus(identity.status ?? "");
  }, [identity]);

  async function saveProfile() {
    const cleanDisplayName = displayName.trim();
    const cleanBluetoothName = bluetoothName.trim();
    const cleanStatus = status.trim() || "Available offline";

    if (!cleanDisplayName) {
      toast.error("Display name is required");
      return;
    }

    if (!cleanBluetoothName) {
      toast.error("Bluetooth nickname is required");
      return;
    }

    setIsSaving(true);

    try {
      await updateIdentity({
        displayName: cleanDisplayName,
        bluetoothName: cleanBluetoothName,
        status: cleanStatus,
      });

      toast.success("Profile updated", {
        description: "Your BlueBox identity was saved on this device.",
      });
    } catch {
      toast.error("Could not save profile");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="min-h-screen px-6 pb-28 pt-2">
      <div className="mb-4">
        <Link
          to="/app/settings"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Settings
        </Link>
      </div>

      <ScreenHeader
        eyebrow="Local Identity"
        title="Edit Profile"
        subtitle={
          <span>This identity stays on your device for offline BlueBox use.</span>
        }
      />

      <div className="mb-6 rounded-2xl border border-border bg-card p-5">
        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-lg font-semibold">
            {displayName ? (
              displayName.slice(0, 2).toUpperCase()
            ) : (
              <User className="h-6 w-6" />
            )}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium">
              {isLoading ? "Loading..." : displayName || "BlueBox User"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {bluetoothName || "BlueBox device"}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Field
            label="Display Name"
            value={displayName}
            onChange={setDisplayName}
            placeholder="Your name"
          />

          <Field
            label="Bluetooth Nickname"
            value={bluetoothName}
            onChange={setBluetoothName}
            placeholder="BlueBox-Nithin"
          />

          <Field
            label="Status"
            value={status}
            onChange={setStatus}
            placeholder="Available offline"
          />
        </div>
      </div>

      <button
        onClick={saveProfile}
        disabled={isSaving || isLoading}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-medium text-primary-foreground disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        {isSaving ? "Saving..." : "Save Profile"}
      </button>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40"
      />
    </label>
  );
}

function ProfileError({ error }: { error: Error }) {
  return (
    <div className="min-h-screen px-6 pt-8 text-sm">
      <h1 className="mb-2 text-lg font-semibold">Profile page error</h1>
      <p className="mb-4 text-muted-foreground">
        BlueBox could not open the profile editor.
      </p>
      <pre className="overflow-auto rounded-xl border border-border bg-card p-4 text-xs">
        {error.message}
      </pre>
      <Link
        to="/app/settings"
        className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 text-primary-foreground"
      >
        Back to Settings
      </Link>
    </div>
  );
}