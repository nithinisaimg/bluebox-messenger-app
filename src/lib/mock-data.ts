export type SignalStrength = "excellent" | "good" | "fair" | "weak";
export type DeviceStatus = "online" | "offline" | "connecting" | "away" | "busy" | "dnd";

export interface Device {
  id: string;
  deviceName: string;
  userName: string;
  signal: SignalStrength;
  signalBars: number;
  type: "phone" | "laptop" | "tablet" | "watch" | "headphones";
  status: DeviceStatus;
  lastSeen: string;
  battery: number;
  address: string;
  connectedSince?: string;
  connected?: boolean;
  avatarInitials: string;
}

export const devices: Device[] = [
  {
    id: "d1",
    deviceName: "iPhone 15 Pro",
    userName: "Aria Nakamura",
    signal: "excellent",
    signalBars: 4,
    type: "phone",
    status: "online",
    lastSeen: "now",
    battery: 82,
    address: "A4:C1:38:9F:2E:11",
    connected: true,
    connectedSince: "12m ago",
    avatarInitials: "AN",
  },
  {
    id: "d2",
    deviceName: "Pixel 9",
    userName: "Marcus Chen",
    signal: "good",
    signalBars: 3,
    type: "phone",
    status: "online",
    lastSeen: "2m",
    battery: 64,
    address: "B8:27:EB:1A:44:9C",
    avatarInitials: "MC",
  },
  {
    id: "d3",
    deviceName: "MacBook Air",
    userName: "Sofia Rossi",
    signal: "good",
    signalBars: 3,
    type: "laptop",
    status: "away",
    lastSeen: "5m",
    battery: 91,
    address: "F0:18:98:11:7B:22",
    avatarInitials: "SR",
  },
  {
    id: "d4",
    deviceName: "Galaxy S24",
    userName: "Ren Adeyemi",
    signal: "fair",
    signalBars: 2,
    type: "phone",
    status: "busy",
    lastSeen: "8m",
    battery: 38,
    address: "D8:96:95:2D:33:AA",
    avatarInitials: "RA",
  },
  {
    id: "d5",
    deviceName: "iPad Pro",
    userName: "Elena Volkov",
    signal: "weak",
    signalBars: 1,
    type: "tablet",
    status: "offline",
    lastSeen: "1h",
    battery: 22,
    address: "E4:5F:01:88:CC:12",
    avatarInitials: "EV",
  },
  {
    id: "d6",
    deviceName: "Watch Ultra",
    userName: "Kai Winter",
    signal: "good",
    signalBars: 3,
    type: "watch",
    status: "online",
    lastSeen: "now",
    battery: 71,
    address: "AC:BC:32:99:04:5D",
    avatarInitials: "KW",
  },
];

export const recentDevices = devices.slice(2, 5);
export const connectedDevice = devices[0];

export interface Message {
  id: string;
  text?: string;
  outgoing: boolean;
  time: string;
  status?: "sent" | "delivered" | "seen" | "pending" | "failed";
  reactions?: string[];
  reply?: { name: string; text: string };
  kind?: "text" | "image" | "voice" | "file" | "date";
  meta?: { name?: string; size?: string; duration?: string };
}

export const messages: Message[] = [
  { id: "m0", kind: "date", outgoing: false, time: "Today" },
  {
    id: "m1",
    text: "Hey! You nearby? Signal looks strong from my end.",
    outgoing: false,
    time: "10:24",
  },
  {
    id: "m2",
    text: "Yeah, about 8 meters away. Bluetooth mesh feels snappy today.",
    outgoing: true,
    time: "10:25",
    status: "seen",
    reactions: ["👍"],
  },
  {
    id: "m3",
    text: "Let's try sending the design file offline.",
    outgoing: false,
    time: "10:26",
    reply: { name: "You", text: "Bluetooth mesh feels snappy today." },
  },
  {
    id: "m4",
    kind: "file",
    outgoing: true,
    time: "10:27",
    status: "delivered",
    meta: { name: "bluebox-brand.pdf", size: "3.4 MB" },
  },
  { id: "m5", kind: "voice", outgoing: false, time: "10:29", meta: { duration: "0:18" } },
  {
    id: "m6",
    text: "Sounds good — pinning this thread.",
    outgoing: true,
    time: "10:31",
    status: "sent",
  },
  { id: "m7", text: "🔥", outgoing: false, time: "10:32", kind: "text" },
];

export interface Chat {
  id: string;
  name: string;
  initials: string;
  last: string;
  time: string;
  unread?: number;
  status: DeviceStatus;
  pinned?: boolean;
  typing?: boolean;
}

export const chats: Chat[] = [
  {
    id: "d1",
    name: "Aria Nakamura",
    initials: "AN",
    last: "Sounds good — pinning this thread.",
    time: "10:31",
    unread: 2,
    status: "online",
    pinned: true,
    typing: true,
  },
  {
    id: "d2",
    name: "Marcus Chen",
    initials: "MC",
    last: "Sent the mesh diagram 📎",
    time: "09:12",
    status: "online",
  },
  {
    id: "d3",
    name: "Sofia Rossi",
    initials: "SR",
    last: "Voice note (0:42)",
    time: "Yesterday",
    unread: 5,
    status: "away",
  },
  {
    id: "d4",
    name: "Ren Adeyemi",
    initials: "RA",
    last: "On my way, ETA 5m",
    time: "Yesterday",
    status: "busy",
  },
  {
    id: "d5",
    name: "Elena Volkov",
    initials: "EV",
    last: "Thanks for the file transfer!",
    time: "Mon",
    status: "offline",
  },
  {
    id: "d6",
    name: "Kai Winter",
    initials: "KW",
    last: "See you at the meetup.",
    time: "Sun",
    status: "online",
  },
];

export interface Group {
  id: string;
  name: string;
  initials: string;
  members: number;
  online: number;
  last: string;
  time: string;
  unread?: number;
}

export const groups: Group[] = [
  {
    id: "g1",
    name: "Mesh Builders",
    initials: "MB",
    members: 12,
    online: 5,
    last: "Marcus: signal test complete ✅",
    time: "10:20",
    unread: 3,
  },
  {
    id: "g2",
    name: "Offline Pioneers",
    initials: "OP",
    members: 28,
    online: 11,
    last: "Sofia: shared bluebox-brand.pdf",
    time: "09:44",
  },
  {
    id: "g3",
    name: "Weekend Devs",
    initials: "WD",
    members: 6,
    online: 2,
    last: "Kai: ping when you're around",
    time: "Yesterday",
    unread: 1,
  },
  {
    id: "g4",
    name: "BlueBox Beta",
    initials: "BB",
    members: 44,
    online: 18,
    last: "Aria: v0.9.2 dropping tonight",
    time: "Mon",
  },
];

export interface FileItem {
  id: string;
  name: string;
  size: string;
  kind: "image" | "video" | "doc" | "audio" | "voice" | "zip" | "pdf" | "apk";
  from: string;
  time: string;
  progress?: number;
  status: "completed" | "waiting" | "in_progress" | "failed" | "paused";
  speed?: string;
  eta?: string;
}

export const files: FileItem[] = [
  {
    id: "f1",
    name: "bluebox-brand.pdf",
    size: "3.4 MB",
    kind: "pdf",
    from: "Aria",
    time: "10:27",
    status: "completed",
  },
  {
    id: "f2",
    name: "mesh-diagram.png",
    size: "1.2 MB",
    kind: "image",
    from: "Marcus",
    time: "09:12",
    status: "completed",
  },
  {
    id: "f3",
    name: "voice-memo-042.m4a",
    size: "512 KB",
    kind: "voice",
    from: "Sofia",
    time: "Yesterday",
    status: "completed",
  },
  {
    id: "f4",
    name: "prototype-v2.zip",
    size: "128 MB",
    kind: "zip",
    from: "Ren",
    progress: 62,
    status: "in_progress",
    speed: "2.4 MB/s",
    eta: "22s",
    time: "now",
  },
  {
    id: "f5",
    name: "keynote-recording.mp4",
    size: "412 MB",
    kind: "video",
    from: "Elena",
    progress: 12,
    status: "paused",
    speed: "0 MB/s",
    eta: "—",
    time: "1m",
  },
  {
    id: "f6",
    name: "bluebox-installer.apk",
    size: "88 MB",
    kind: "apk",
    from: "Kai",
    status: "waiting",
    time: "2m",
  },
  {
    id: "f7",
    name: "field-notes.txt",
    size: "12 KB",
    kind: "doc",
    from: "Marcus",
    status: "failed",
    time: "5m",
  },
];

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  kind: "device" | "file" | "group" | "connection";
  unread?: boolean;
}

export const notifications: AppNotification[] = [
  {
    id: "n1",
    title: "New device nearby",
    body: "Marcus Chen (Pixel 9) is within range",
    time: "2m",
    kind: "device",
    unread: true,
  },
  {
    id: "n2",
    title: "File received",
    body: "bluebox-brand.pdf from Aria Nakamura",
    time: "12m",
    kind: "file",
    unread: true,
  },
  {
    id: "n3",
    title: "Group invitation",
    body: "You were added to Mesh Builders",
    time: "1h",
    kind: "group",
  },
  {
    id: "n4",
    title: "Transfer completed",
    body: "mesh-diagram.png · 1.2 MB",
    time: "3h",
    kind: "file",
  },
  {
    id: "n5",
    title: "Connection restored",
    body: "Reconnected to Aria Nakamura",
    time: "5h",
    kind: "connection",
  },
];
