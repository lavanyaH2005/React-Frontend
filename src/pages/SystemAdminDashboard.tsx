import React, { useState } from "react";
import DashboardLayout from "../components/common/DashboardLayout";
import Header from "../components/common/Header";
import StatCard from "../components/common/StatCard";
import ResourceRow from "../components/common/ResourceRow";
import { useAuth } from "../contexts/AuthContext";
import { useNotifications } from "../contexts/NotificationContext";
import { getResourcesByDepartment, getBookingsByDepartment, cancelBooking, DEPT_LABELS, Department, MOCK_ROOMS, MOCK_DESKS, MOCK_PARKING, Resource } from "../data/mockData";
import { Server, Shield, Database, HardDrive, Plus, X } from "lucide-react";

const SystemAdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [, forceUpdate] = useState(0);
  const [showCreate, setShowCreate] = useState(false);
  const [createName, setCreateName] = useState("");
  const [createDesc, setCreateDesc] = useState("");

  const dept: Department = user?.department || "rooms";
  const deptResources = getResourcesByDepartment(dept);
  const deptBookings = getBookingsByDepartment(dept).filter(b => b.status === "confirmed");

  const handleCancel = (bookingId: string, userName: string) => {
    cancelBooking(bookingId);
    addNotification(`Booking ${bookingId} by ${userName} has been cancelled.`, "warning");
    forceUpdate(n => n + 1);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification(`New resource "${createName}" created in ${DEPT_LABELS[dept]}.`, "success");
    setShowCreate(false);
    setCreateName("");
    setCreateDesc("");
  };

  return (
    <DashboardLayout>
      <Header title="System Admin" subtitle={`Managing ${DEPT_LABELS[dept]}`} />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Resources" value={deptResources.length} icon={Server} change={DEPT_LABELS[dept]} changeType="neutral" />
          <StatCard label="Active Bookings" value={deptBookings.length} icon={Shield} change="In your department" changeType="neutral" />
          <StatCard label="DB Connections" value={156} icon={Database} change="72% capacity" changeType="neutral" />
          <StatCard label="Storage Used" value="64%" icon={HardDrive} change="128 GB / 200 GB" changeType="neutral" />
        </div>

        {/* Create for own dept */}
        <div className="flex gap-3">
          <button onClick={() => setShowCreate(!showCreate)}
            className="flex items-center gap-1.5 text-xs font-medium bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md transition-colors">
            <Plus className="w-3.5 h-3.5" /> Create {DEPT_LABELS[dept].slice(0, -1)}
          </button>
        </div>

        {showCreate && (
          <div className="glass-card p-5 animate-fade-in max-w-lg">
            <h3 className="text-sm font-semibold text-foreground mb-3">Create New {DEPT_LABELS[dept].slice(0, -1)}</h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Name</label>
                <input type="text" value={createName} onChange={e => setCreateName(e.target.value)} required
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Description</label>
                <textarea value={createDesc} onChange={e => setCreateDesc(e.target.value)} required
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring min-h-[60px] resize-none" />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium px-4 py-2 rounded-md transition-colors">Create</button>
                <button type="button" onClick={() => setShowCreate(false)} className="bg-secondary hover:bg-secondary/80 text-foreground text-sm px-4 py-2 rounded-md transition-colors">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Department Bookings */}
        {deptBookings.length > 0 && (
          <div className="glass-card">
            <div className="p-4 border-b border-border">
              <h2 className="text-sm font-semibold text-foreground">{DEPT_LABELS[dept]} - User Bookings</h2>
            </div>
            <div className="divide-y divide-border">
              {deptBookings.map(b => (
                <div key={b.id} className="px-4 py-3 flex items-center justify-between table-row-hover">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono text-muted-foreground">{b.id}</span>
                    <div>
                      <p className="text-sm text-foreground">{b.userName} → {b.resourceName}</p>
                      <p className="text-xs text-muted-foreground">{b.date} · {b.startTime} - {b.endTime}</p>
                    </div>
                  </div>
                  <button onClick={() => handleCancel(b.id, b.userName)}
                    className="flex items-center gap-1 text-xs bg-destructive/10 hover:bg-destructive/20 text-destructive px-2.5 py-1.5 rounded-md transition-colors">
                    <X className="w-3 h-3" /> Cancel
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Only show own department resources */}
        <ResourceRow department={dept} resources={deptResources} />
      </div>
    </DashboardLayout>
  );
};

export default SystemAdminDashboard;
