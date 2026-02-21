import React, { useState, useMemo } from "react";
import DashboardLayout from "../components/common/DashboardLayout";
import Header from "../components/common/Header";
import { useAuth } from "../contexts/AuthContext";
import { useNotifications } from "../contexts/NotificationContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { addBooking, TIME_SLOTS, joinWaitlist, getWaitlist, getBookings, Department, DEPT_LABELS } from "../data/mockData";
import { CalendarCheck, ArrowLeft, Clock, AlertTriangle, X } from "lucide-react";

// 15-min gap (1 slot) cleaning time after each booking
function getBookedSlots(resourceId: string, date: string): { start: string; end: string }[] {
  return getBookings()
    .filter(b => b.resourceId === resourceId && b.date === date && b.status === "confirmed")
    .map(b => ({ start: b.startTime, end: b.endTime }));
}

function slotIndex(time: string): number {
  return TIME_SLOTS.indexOf(time);
}

function isSlotAvailable(slot: string, bookedSlots: { start: string; end: string }[]): boolean {
  const si = slotIndex(slot);
  for (const b of bookedSlots) {
    const bStart = slotIndex(b.start);
    const bEnd = slotIndex(b.end);
    // blocked = booking range + 1 slot cleaning after
    if (si >= bStart && si <= bEnd) return false;
  }
  return true;
}

function getAvailableStartSlots(bookedSlots: { start: string; end: string }[]): string[] {
  return TIME_SLOTS.filter(slot => {
    const si = slotIndex(slot);
    for (const b of bookedSlots) {
      const bStart = slotIndex(b.start);
      const bEnd = slotIndex(b.end);
      // Can't start during booking or cleaning (1 slot after end)
      if (si >= bStart && si <= Math.min(bEnd + 1, TIME_SLOTS.length - 1)) return false;
    }
    return true;
  });
}

function getAvailableEndSlots(startTime: string, bookedSlots: { start: string; end: string }[]): string[] {
  const startIdx = slotIndex(startTime);
  if (startIdx === -1) return [];
  const ends: string[] = [];
  for (let i = startIdx + 1; i < TIME_SLOTS.length; i++) {
    // Check if any booking starts at or before this slot
    let blocked = false;
    for (const b of bookedSlots) {
      const bStart = slotIndex(b.start);
      // Must end before next booking starts (minus 1 for cleaning)
      if (i >= bStart) { blocked = true; break; }
    }
    if (blocked) break;
    ends.push(TIME_SLOTS[i]);
  }
  return ends;
}

const BOOKING_TYPES: Department[] = ["rooms", "desks", "parking"];

const Booking: React.FC = () => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const preResource = searchParams.get("resource") || "";
  const preName = searchParams.get("name") || "";
  const preDept = (searchParams.get("dept") as Department) || "rooms";

  const [form, setForm] = useState({
    title: preName,
    type: preDept,
    resourceId: preResource,
    date: "",
    startTime: "",
    endTime: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [showClose, setShowClose] = useState(true);

  const backPath = user?.role === "admin" ? "/admin" : user?.role === "system_admin" ? "/system-admin" : "/dashboard";

  const bookedSlots = useMemo(() =>
    form.resourceId && form.date ? getBookedSlots(form.resourceId, form.date) : [],
    [form.resourceId, form.date]
  );

  const availableStarts = useMemo(() => getAvailableStartSlots(bookedSlots), [bookedSlots]);
  const availableEnds = useMemo(() =>
    form.startTime ? getAvailableEndSlots(form.startTime, bookedSlots) : [],
    [form.startTime, bookedSlots]
  );

  // Check if selected time is on waitlist (not available)
  const isWaitlistSlot = form.startTime && !availableStarts.includes(form.startTime);
  const waitlistCount = form.resourceId && form.date && form.startTime
    ? getWaitlist(form.resourceId, form.date, form.startTime).length
    : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (isWaitlistSlot) {
      const pos = joinWaitlist(form.resourceId, form.date, form.startTime, user.id, user.name);
      addNotification(`You've been added to the waitlist (position #${pos}) for ${form.title} on ${form.date} at ${form.startTime}. You'll have 10 minutes to confirm when it's your turn.`, "info");
      setSubmitted(true);
      setTimeout(() => navigate(backPath), 2500);
      return;
    }

    addBooking({
      resourceId: form.resourceId || `CUSTOM-${Date.now()}`,
      resourceName: form.title,
      department: form.type as Department,
      userId: user.id,
      userName: user.name,
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      status: "confirmed",
    });
    addNotification(`Booking confirmed: ${form.title} on ${form.date} from ${form.startTime} to ${form.endTime}`, "success");
    setSubmitted(true);
    setTimeout(() => navigate(backPath), 2000);
  };

  if (!showClose) return null;

  return (
    <DashboardLayout>
      <Header title="Create Booking" subtitle="Schedule a new resource booking" />
      <div className="p-6 max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(backPath)}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
          <button onClick={() => { setShowClose(false); navigate(backPath); }}
            className="p-1.5 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="glass-card p-8 text-center animate-fade-in">
            <div className={`w-12 h-12 rounded-full ${isWaitlistSlot ? "bg-warning/10" : "bg-success/10"} flex items-center justify-center mx-auto mb-4`}>
              {isWaitlistSlot ? <Clock className="w-6 h-6 text-warning" /> : <CalendarCheck className="w-6 h-6 text-success" />}
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">
              {isWaitlistSlot ? "Added to Waitlist!" : "Booking Created!"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {isWaitlistSlot
                ? "You'll be notified when the slot becomes available. You'll have 10 minutes to confirm."
                : "Your booking has been submitted successfully. Redirecting..."}
            </p>
          </div>
        ) : (
          <div className="glass-card p-6 animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Booking Title / Resource Name</label>
                <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                  className="w-full bg-secondary border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Resource name" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Resource Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {BOOKING_TYPES.map(t => (
                    <button key={t} type="button" onClick={() => setForm({ ...form, type: t })}
                      className={`p-2.5 rounded-md border text-xs font-medium transition-colors ${form.type === t ? "border-primary bg-primary/10 text-foreground" : "border-border bg-secondary text-muted-foreground"}`}>
                      {DEPT_LABELS[t]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Date</label>
                <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value, startTime: "", endTime: "" })}
                  className="w-full bg-secondary border border-border rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring" required />
              </div>

              {/* Time Grid */}
              {form.date && (
                <div className="space-y-3 animate-fade-in">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Start Time (15-min intervals)
                    </label>
                    <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5">
                      {TIME_SLOTS.slice(0, -1).map(slot => {
                        const available = availableStarts.includes(slot);
                        const selected = form.startTime === slot;
                        return (
                          <button key={slot} type="button"
                            onClick={() => setForm({ ...form, startTime: slot, endTime: "" })}
                            className={`text-xs font-mono py-1.5 px-1 rounded transition-all ${
                              selected ? "bg-primary text-primary-foreground ring-2 ring-ring" :
                              available ? "bg-secondary hover:bg-secondary/80 text-foreground" :
                              "bg-warning/10 text-warning hover:bg-warning/20"
                            }`}>
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {form.startTime && !availableStarts.includes(form.startTime) && (
                      <div className="flex items-center gap-2 mt-2 text-warning text-xs">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>This slot is booked. Join waitlist ({waitlistCount} in queue)</span>
                      </div>
                    )}
                  </div>

                  {form.startTime && availableStarts.includes(form.startTime) && (
                    <div className="animate-fade-in">
                      <label className="block text-sm font-medium text-foreground mb-1.5">End Time</label>
                      <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5">
                        {availableEnds.map(slot => {
                          const selected = form.endTime === slot;
                          return (
                            <button key={slot} type="button"
                              onClick={() => setForm({ ...form, endTime: slot })}
                              className={`text-xs font-mono py-1.5 px-1 rounded transition-all ${
                                selected ? "bg-primary text-primary-foreground ring-2 ring-ring" :
                                "bg-secondary hover:bg-secondary/80 text-foreground"
                              }`}>
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                      {availableEnds.length === 0 && (
                        <p className="text-xs text-muted-foreground mt-1">No end slots available after this start time.</p>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Notes (optional)</label>
                <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
                  className="w-full bg-secondary border border-border rounded-md px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring min-h-[80px] resize-none"
                  placeholder="Any additional details..." />
              </div>

              <button type="submit"
                disabled={!form.startTime || (!isWaitlistSlot && !form.endTime)}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 rounded-md transition-colors text-sm disabled:opacity-50">
                {isWaitlistSlot ? `Join Waitlist (Position #${waitlistCount + 1})` : "Create Booking"}
              </button>
            </form>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Booking;
