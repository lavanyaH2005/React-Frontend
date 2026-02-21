import React, { useState } from "react";
import DashboardLayout from "../components/common/DashboardLayout";
import Header from "../components/common/Header";
import StatCard from "../components/common/StatCard";
import ResourceRow from "../components/common/ResourceRow";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "../contexts/NotificationContext";
import { MOCK_ROOMS, MOCK_DESKS, MOCK_PARKING, getBookings, cancelBooking, Department, DEPT_LABELS } from "../data/mockData";
import { Users, CalendarCheck, TrendingUp, Activity, Plus, X } from "lucide-react";

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const [, forceUpdate] = useState(0);
  const [showCreate, setShowCreate] = useState(false);
  const [createDept, setCreateDept] = useState<Department>("rooms");
  const [createName, setCreateName] = useState("");
  const [createDesc, setCreateDesc] = useState("");
  const [createFloor, setCreateFloor] = useState("");
  const [createCapacity, setCreateCapacity] = useState("");

  const bookings = getBookings().filter(b => b.status === "confirmed");

  const handleCancelBooking = (bookingId: string, userName: string) => {
    cancelBooking(bookingId);
    addNotification(`Booking ${bookingId} by ${userName} has been cancelled by admin.`, "warning");
    forceUpdate(n => n + 1);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification(`New ${createDept.slice(0, -1)} "${createName}" created successfully.`, "success");
    setShowCreate(false);
    setCreateName("");
    setCreateDesc("");
  };

  return (
    <DashboardLayout>
      <Header title="Admin Dashboard" subtitle="Full workspace management" />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Users" value={1284} icon={Users} change="+12% from last month" changeType="positive" />
          <StatCard label="Active Bookings" value={bookings.length} icon={CalendarCheck} change="All departments" changeType="positive" />
          <StatCard label="Revenue" value="$24.5K" icon={TrendingUp} change="+8.2% this week" changeType="positive" />
          <StatCard label="System Health" value="99.9%" icon={Activity} change="All systems operational" changeType="neutral" />
        </div>

        {/* Create Resource Button */}
        <div className="flex gap-3">
          <button onClick={() => setShowCreate(!showCreate)}
            className="flex items-center gap-1.5 text-xs font-medium bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md transition-colors">
            <Plus className="w-3.5 h-3.5" /> Create New Resource
          </button>
        </div>

        {/* Create Form */}
        {showCreate && (
          <div className="glass-card p-5 animate-fade-in max-w-lg">
            <h3 className="text-sm font-semibold text-foreground mb-3">Create New Resource</h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Department</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["rooms", "desks", "parking"] as Department[]).map(d => (
                    <button key={d} type="button" onClick={() => setCreateDept(d)}
                      className={`p-2 rounded-md border text-xs font-medium transition-colors ${createDept === d ? "border-primary bg-primary/10 text-foreground" : "border-border bg-secondary text-muted-foreground"}`}>
                      {DEPT_LABELS[d]}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Name</label>
                <input type="text" value={createName} onChange={e => setCreateName(e.target.value)} required
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="e.g. Summit Hall" />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Description</label>
                <textarea value={createDesc} onChange={e => setCreateDesc(e.target.value)} required
                  className="w-full bg-secondary border border-border rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring min-h-[60px] resize-none"
                  placeholder="Describe the resource..." />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">Floor</label>
                  <input type="text" value={createFloor} onChange={e => setCreateFloor(e.target.value)}
                    className="w-full bg-secondary border border-border rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Floor 1" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1">Capacity</label>
                  <input type="number" value={createCapacity} onChange={e => setCreateCapacity(e.target.value)}
                    className="w-full bg-secondary border border-border rounded-md px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="10" />
                </div>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium px-4 py-2 rounded-md transition-colors">Create</button>
                <button type="button" onClick={() => setShowCreate(false)} className="bg-secondary hover:bg-secondary/80 text-foreground text-sm px-4 py-2 rounded-md transition-colors">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* All Bookings */}
        {bookings.length > 0 && (
          <div className="glass-card">
            <div className="p-4 border-b border-border">
              <h2 className="text-sm font-semibold text-foreground">All Active Bookings</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">ID</th>
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">User</th>
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Resource</th>
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Date/Time</th>
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id} className="table-row-hover border-b border-border last:border-0">
                      <td className="px-4 py-3 text-sm font-mono text-muted-foreground">{b.id}</td>
                      <td className="px-4 py-3 text-sm text-foreground">{b.userName}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{b.resourceName}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{b.date} · {b.startTime}-{b.endTime}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => handleCancelBooking(b.id, b.userName)}
                          className="flex items-center gap-1 text-xs bg-destructive/10 hover:bg-destructive/20 text-destructive px-2 py-1 rounded-md transition-colors">
                          <X className="w-3 h-3" /> Cancel
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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

export default AdminDashboard;
