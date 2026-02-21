import React, { useState } from "react";
import DashboardLayout from "../components/common/DashboardLayout";
import Header from "../components/common/Header";
import StatCard from "../components/common/StatCard";
import ResourceRow from "../components/common/ResourceRow";
import { useAuth } from "../contexts/AuthContext";
import { useNotifications } from "../contexts/NotificationContext";
import { MOCK_ROOMS, MOCK_DESKS, MOCK_PARKING, getBookingsByUser, cancelBooking } from "../data/mockData";
import { CalendarCheck, Clock, CheckCircle, X } from "lucide-react";

const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [, forceUpdate] = useState(0);

  const bookings = user ? getBookingsByUser(user.id) : [];
  const activeBookings = bookings.filter(b => b.status === "confirmed");

  const handleCancel = (bookingId: string) => {
    cancelBooking(bookingId);
    addNotification(`Your booking ${bookingId} has been cancelled.`, "warning");
    forceUpdate(n => n + 1);
  };

  return (
    <DashboardLayout>
      <Header title="My Dashboard" subtitle="Your bookings and activity" />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard label="Active Bookings" value={activeBookings.length} icon={CalendarCheck} change="Current active" changeType="neutral" />
          <StatCard label="Pending Requests" value={1} icon={Clock} change="Awaiting approval" changeType="neutral" />
          <StatCard label="Completed" value={12} icon={CheckCircle} change="This month" changeType="positive" />
        </div>

        {/* My Bookings */}
        {activeBookings.length > 0 && (
          <div className="glass-card animate-fade-in">
            <div className="p-4 border-b border-border">
              <h2 className="text-sm font-semibold text-foreground">My Active Bookings</h2>
            </div>
            <div className="divide-y divide-border">
              {activeBookings.map(b => (
                <div key={b.id} className="px-4 py-3 flex items-center justify-between table-row-hover">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono text-muted-foreground">{b.id}</span>
                    <div>
                      <p className="text-sm text-foreground">{b.resourceName}</p>
                      <p className="text-xs text-muted-foreground">{b.date} · {b.startTime} - {b.endTime}</p>
                    </div>
                  </div>
                  <button onClick={() => handleCancel(b.id)}
                    className="flex items-center gap-1 text-xs bg-destructive/10 hover:bg-destructive/20 text-destructive px-2.5 py-1.5 rounded-md transition-colors">
                    <X className="w-3 h-3" /> Cancel
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resource Rows */}
        <ResourceRow department="rooms" resources={MOCK_ROOMS} />
        <ResourceRow department="desks" resources={MOCK_DESKS} />
        <ResourceRow department="parking" resources={MOCK_PARKING} />
      </div>
    </DashboardLayout>
  );
};

export default UserDashboard;
