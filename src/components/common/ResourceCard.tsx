import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { Resource } from "../../data/mockData";
import { Info, CalendarPlus } from "lucide-react";

interface ResourceCardProps {
  resource: Resource;
  showBookNow?: boolean;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource, showBookNow = true }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const basePath = user?.role === "admin" ? "/admin" : user?.role === "system_admin" ? "/system-admin" : "/dashboard";

  return (
    <div className="glass-card overflow-hidden group hover:border-primary/30 transition-all duration-300 animate-fade-in min-w-[280px] w-[280px] flex-shrink-0">
      <div className="relative h-40 overflow-hidden">
        <img
          src={resource.image}
          alt={resource.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm text-xs font-mono px-2 py-1 rounded-md text-foreground">
          {resource.id}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-sm font-semibold text-foreground truncate">{resource.name}</h3>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{resource.description}</p>
        {resource.slotNumber && (
          <p className="text-xs text-primary mt-1 font-mono">Slot: {resource.slotNumber}</p>
        )}
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => navigate(`${basePath}/resource/${resource.id}`)}
            className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium bg-secondary hover:bg-secondary/80 text-foreground px-3 py-2 rounded-md transition-colors"
          >
            <Info className="w-3.5 h-3.5" />
            Details
          </button>
          {showBookNow && (
            <button
              onClick={() => navigate(`${basePath}/booking?resource=${resource.id}&name=${encodeURIComponent(resource.name)}&dept=${resource.department}`)}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-2 rounded-md transition-colors"
            >
              <CalendarPlus className="w-3.5 h-3.5" />
              Book Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
