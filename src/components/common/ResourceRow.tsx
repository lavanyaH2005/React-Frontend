import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { Resource, Department, DEPT_LABELS } from "../../data/mockData";
import ResourceCard from "./ResourceCard";
import { ArrowRight } from "lucide-react";

interface ResourceRowProps {
  department: Department;
  resources: Resource[];
  showBookNow?: boolean;
}

const ResourceRow: React.FC<ResourceRowProps> = ({ department, resources, showBookNow }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const basePath = user?.role === "admin" ? "/admin" : user?.role === "system_admin" ? "/system-admin" : "/dashboard";
  const displayed = resources.slice(0, 3);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">{DEPT_LABELS[department]}</h2>
        <button
          onClick={() => navigate(`${basePath}/resources/${department}`)}
          className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors font-medium"
        >
          View More
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {displayed.map(r => (
          <ResourceCard key={r.id} resource={r} showBookNow={showBookNow} />
        ))}
      </div>
    </div>
  );
};

export default ResourceRow;
