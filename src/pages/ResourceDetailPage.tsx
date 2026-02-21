import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../components/common/DashboardLayout";
import Header from "../components/common/Header";
import { useAuth } from "../contexts/AuthContext";
import { ALL_RESOURCES, getBookingsByDepartment, DEPT_LABELS } from "../data/mockData";
import { useNotifications } from "../contexts/NotificationContext";
import { cancelBooking } from "../data/mockData";
import { ArrowLeft, CalendarPlus, MapPin, Users, Clock, Layers, X } from "lucide-react";

const ResourceDetailPage: React.FC = () => {
  const { resourceId } = useParams<{ resourceId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const basePath = user?.role === "admin" ? "/admin" : user?.role === "system_admin" ? "/system-admin" : "/dashboard";

  const resource = ALL_RESOURCES.find(r => r.id === resourceId);
  if (!resource) return (
    <DashboardLayout>
      <Header title="Not Found" />
      <div className="p-6 text-center text-muted-foreground">Resource not found.</div>
    </DashboardLayout>
  );

  const isAdminOrSysAdmin = user?.role === "admin" || user?.role === "system_admin";
  const bookings = isAdminOrSysAdmin ? getBookingsByDepartment(resource.department).filter(b => b.resourceId === resource.id && b.status === "confirmed") : [];

  const handleCancelBooking = (bookingId: string, userName: string) => {
    cancelBooking(bookingId);
    addNotification(`Booking ${bookingId} by ${userName} has been cancelled.`, "warning");
  };

  return (
    <DashboardLayout>
      <Header title={resource.name} subtitle={DEPT_LABELS[resource.department]} />
      <div className="p-6 max-w-4xl space-y-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="glass-card overflow-hidden animate-fade-in">
          <div className="relative h-64 overflow-hidden">
            <img src={resource.image} alt={resource.name} className="w-full h-full object-cover" />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background/90 to-transparent p-6">
              <h1 className="text-xl font-bold text-foreground">{resource.name}</h1>
              <p className="text-sm text-muted-foreground font-mono">{resource.id}</p>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <p className="text-sm text-foreground leading-relaxed">{resource.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {resource.distance && (
                <div className="bg-secondary rounded-md p-3 text-center">
                  <MapPin className="w-4 h-4 text-primary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Distance</p>
                  <p className="text-sm font-medium text-foreground">{resource.distance}</p>
                </div>
              )}
              {resource.capacity && (
                <div className="bg-secondary rounded-md p-3 text-center">
                  <Users className="w-4 h-4 text-primary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Capacity</p>
                  <p className="text-sm font-medium text-foreground">{resource.capacity} people</p>
                </div>
              )}
              {resource.floor && (
                <div className="bg-secondary rounded-md p-3 text-center">
                  <Layers className="w-4 h-4 text-primary mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="text-sm font-medium text-foreground">{resource.floor}</p>
                </div>
              )}
              <div className="bg-secondary rounded-md p-3 text-center">
                <Clock className="w-4 h-4 text-primary mx-auto mb-1" />
                <p className="text-xs text-muted-foreground">Available Slots</p>
                <p className="text-sm font-medium text-foreground">{resource.availableTimes.length}</p>
              </div>
            </div>

            {resource.amenities && (
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">Amenities</p>
                <div className="flex flex-wrap gap-2">
                  {resource.amenities.map(a => (
                    <span key={a} className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full">{a}</span>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2">Available Time Slots</p>
              <div className="flex flex-wrap gap-1.5">
                {resource.availableTimes.slice(0, 16).map(t => (
                  <span key={t} className="text-xs bg-success/10 text-success px-2 py-1 rounded font-mono">{t}</span>
                ))}
                {resource.availableTimes.length > 16 && (
                  <span className="text-xs text-muted-foreground px-2 py-1">+{resource.availableTimes.length - 16} more</span>
                )}
              </div>
            </div>

            <button
              onClick={() => navigate(`${basePath}/booking?resource=${resource.id}&name=${encodeURIComponent(resource.name)}&dept=${resource.department}`)}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 rounded-md transition-colors text-sm"
            >
              <CalendarPlus className="w-4 h-4" /> Book Now
            </button>
          </div>
        </div>

        {/* Admin/SysAdmin: User bookings for this resource */}
        {isAdminOrSysAdmin && bookings.length > 0 && (
          <div className="glass-card animate-fade-in">
            <div className="p-4 border-b border-border">
              <h2 className="text-sm font-semibold text-foreground">Active Bookings for this Resource</h2>
            </div>
            <div className="divide-y divide-border">
              {bookings.map(b => (
                <div key={b.id} className="px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-foreground">{b.userName}</p>
                    <p className="text-xs text-muted-foreground">{b.date} · {b.startTime} - {b.endTime}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-success/10 text-success px-2 py-1 rounded-full">{b.status}</span>
                    <button
                      onClick={() => handleCancelBooking(b.id, b.userName)}
                      className="flex items-center gap-1 text-xs bg-destructive/10 hover:bg-destructive/20 text-destructive px-2 py-1 rounded-md transition-colors"
                    >
                      <X className="w-3 h-3" /> Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ResourceDetailPage;
