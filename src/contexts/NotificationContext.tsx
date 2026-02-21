import React, { createContext, useContext, useState, useCallback } from "react";

export interface Notification {
  id: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: Date;
  read: boolean;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (message: string, type?: Notification["type"]) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: "n1", message: "Welcome to Workspace! Explore rooms, desks, and parking.", type: "info", timestamp: new Date(), read: false },
    { id: "n2", message: "Your booking for Summit Hall is confirmed for tomorrow.", type: "success", timestamp: new Date(Date.now() - 3600000), read: false },
    { id: "n3", message: "Parking Slot A-1 has been released. Book now!", type: "warning", timestamp: new Date(Date.now() - 7200000), read: false },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = useCallback((message: string, type: Notification["type"] = "info") => {
    setNotifications(prev => [
      { id: `n-${Date.now()}`, message, type, timestamp: new Date(), read: false },
      ...prev,
    ]);
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markAsRead, markAllAsRead, clearAll }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be inside NotificationProvider");
  return ctx;
};
