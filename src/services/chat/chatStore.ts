import { useState, useEffect } from "react";
import type { DeviceStatus } from "@/lib/mock-data";

import { AVATAR_PRESETS } from "../identity/avatarPresets";

export interface ChatItem {
  id: string;
  name: string;
  initials: string;
  avatarId?: string;
  status: DeviceStatus;
  last: string;
  time: string;
  unread?: number;
  typing?: boolean;
  pinned?: boolean;
  peerId?: string;
}

export interface MessageItem {
  id: string;
  sender: string;
  time: string;
  outgoing?: boolean;
  text?: string;
  status?: "pending" | "sent" | "delivered" | "seen";
  reactions?: string[];
  reply?: { sender: string; text: string };
  kind?: "msg" | "date" | "system";
}

export interface GroupItem {
  id: string;
  name: string;
  initials: string;
  last: string;
  time: string;
  unread?: number;
  members: number;
  online: number;
  description?: string;
}

export interface FileItem {
  id: string;
  name: string;
  size: string;
  from: string;
  time: string;
  kind: "image" | "video" | "doc" | "audio" | "voice" | "zip" | "pdf" | "apk";
  status: "completed" | "in_progress" | "paused" | "failed" | "waiting";
  progress?: number;
  speed?: string;
  eta?: string;
}

const STORAGE_KEYS = {
  CHATS: "bluebox.chats",
  MESSAGES: "bluebox.messages",
  GROUPS: "bluebox.groups",
  FILES: "bluebox.files",
} as const;

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent("bluebox_store_updated", { detail: { key } }));
  } catch (err) {
    console.warn("Error saving to localStorage", err);
  }
}

export const chatStore = {
  getChats(): ChatItem[] {
    return loadFromStorage<ChatItem[]>(STORAGE_KEYS.CHATS, []);
  },

  getChatById(id: string): ChatItem | undefined {
    return this.getChats().find((c) => c.id === id);
  },

  createChat(peer: { id?: string; name: string; peerId?: string }): ChatItem {
    const chats = this.getChats();
    const existing = peer.peerId
      ? chats.find((c) => c.peerId === peer.peerId || c.id === peer.id)
      : chats.find((c) => c.name.toLowerCase() === peer.name.toLowerCase());

    if (existing) return existing;

    const initials =
      peer.name
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "BB";

    const hash = (peer.id ?? peer.name)
      .split("")
      .reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const avatarId = AVATAR_PRESETS[Math.abs(hash) % AVATAR_PRESETS.length].id;

    const newChat: ChatItem = {
      id: peer.id ?? `chat-${Date.now()}`,
      name: peer.name,
      initials,
      avatarId,
      status: "online",
      last: "Connected over Bluetooth",
      time: "Just now",
      unread: 0,
      peerId: peer.peerId,
    };

    saveToStorage(STORAGE_KEYS.CHATS, [newChat, ...chats]);
    return newChat;
  },

  getMessages(chatId: string): MessageItem[] {
    const all = loadFromStorage<Record<string, MessageItem[]>>(STORAGE_KEYS.MESSAGES, {});
    return all[chatId] || [];
  },

  sendMessage(chatId: string, text: string, senderName = "You"): MessageItem {
    const all = loadFromStorage<Record<string, MessageItem[]>>(STORAGE_KEYS.MESSAGES, {});
    const chatMessages = all[chatId] || [];

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const newMsg: MessageItem = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: senderName,
      time: timeStr,
      outgoing: true,
      text,
      status: "delivered",
      kind: "msg",
    };

    all[chatId] = [...chatMessages, newMsg];
    saveToStorage(STORAGE_KEYS.MESSAGES, all);

    // Update last message in chat
    const chats = this.getChats().map((c) =>
      c.id === chatId ? { ...c, last: text, time: timeStr } : c,
    );
    saveToStorage(STORAGE_KEYS.CHATS, chats);

    return newMsg;
  },

  getGroups(): GroupItem[] {
    return loadFromStorage<GroupItem[]>(STORAGE_KEYS.GROUPS, []);
  },

  createGroup(name: string, description?: string): GroupItem {
    const groups = this.getGroups();
    const initials =
      name
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "GR";

    const newGroup: GroupItem = {
      id: `group-${Date.now()}`,
      name,
      initials,
      last: "Group mesh network initialized",
      time: "Just now",
      unread: 0,
      members: 1,
      online: 1,
      description,
    };

    saveToStorage(STORAGE_KEYS.GROUPS, [newGroup, ...groups]);
    return newGroup;
  },

  getFiles(): FileItem[] {
    return loadFromStorage<FileItem[]>(STORAGE_KEYS.FILES, []);
  },

  addFile(file: File): FileItem {
    const files = this.getFiles();
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

    let kind: FileItem["kind"] = "doc";
    if (["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(extension)) kind = "image";
    else if (["mp4", "mkv", "mov", "avi"].includes(extension)) kind = "video";
    else if (["mp3", "wav", "m4a", "aac", "ogg"].includes(extension)) kind = "audio";
    else if (["zip", "tar", "gz", "7z", "rar"].includes(extension)) kind = "zip";
    else if (extension === "pdf") kind = "pdf";
    else if (extension === "apk") kind = "apk";

    const sizeInMB = file.size / (1024 * 1024);
    const sizeStr =
      sizeInMB >= 1 ? `${sizeInMB.toFixed(1)} MB` : `${(file.size / 1024).toFixed(0)} KB`;

    const newFile: FileItem = {
      id: `file-${Date.now()}`,
      name: file.name,
      size: sizeStr,
      from: "You",
      time: "Just now",
      kind,
      status: "completed",
      progress: 100,
    };

    saveToStorage(STORAGE_KEYS.FILES, [newFile, ...files]);
    return newFile;
  },
};

export function useChatStore() {
  const [chats, setChats] = useState<ChatItem[]>(() => chatStore.getChats());
  const [groups, setGroups] = useState<GroupItem[]>(() => chatStore.getGroups());
  const [files, setFiles] = useState<FileItem[]>(() => chatStore.getFiles());

  useEffect(() => {
    function handleUpdate() {
      setChats(chatStore.getChats());
      setGroups(chatStore.getGroups());
      setFiles(chatStore.getFiles());
    }

    window.addEventListener("bluebox_store_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("bluebox_store_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return {
    chats,
    groups,
    files,
    createChat: (peer: { id?: string; name: string; peerId?: string }) =>
      chatStore.createChat(peer),
    sendMessage: (chatId: string, text: string) => chatStore.sendMessage(chatId, text),
    createGroup: (name: string, description?: string) => chatStore.createGroup(name, description),
    addFile: (file: File) => chatStore.addFile(file),
  };
}
