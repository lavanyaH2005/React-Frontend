import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../components/common/DashboardLayout";
import Header from "../components/common/Header";
import { useAuth } from "../contexts/AuthContext";
import { getResourcesByDepartment, Department, Resource, DEPT_LABELS } from "../data/mockData";
import { ArrowLeft, Info, CalendarPlus, Search } from "lucide-react";

const PAGE_SIZE = 6;

const ResourceListPage: React.FC = () => {
  const { department } = useParams<{ department: string }>();
  const dept = department as Department;
  const { user } = useAuth();
  const navigate = useNavigate();
  const basePath = user?.role === "admin" ? "/admin" : user?.role === "system_admin" ? "/system-admin" : "/dashboard";

  const allResources = getResourcesByDepartment(dept);
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loaderRef = useRef<HTMLDivElement>(null);

  const filtered = allResources.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.id.toLowerCase().includes(search.toLowerCase()) ||
    r.description.toLowerCase().includes(search.toLowerCase())
  );

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const loadMore = useCallback(() => {
    if (hasMore) setVisibleCount(prev => prev + PAGE_SIZE);
  }, [hasMore]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) loadMore();
    }, { threshold: 0.1 });
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <DashboardLayout>
      <Header title={DEPT_LABELS[dept] || "Resources"} subtitle={`Browse all ${dept}`} />
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(basePath)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={`Search ${dept}...`}
              className="w-full bg-secondary border border-border rounded-md pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visible.map((r, i) => (
            <ResourceListItem key={r.id} resource={r} basePath={basePath} navigate={navigate} index={i} />
          ))}
        </div>

        {hasMore && (
          <div ref={loaderRef} className="flex justify-center py-6">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!hasMore && visible.length > 0 && (
          <p className="text-center text-xs text-muted-foreground py-4">All {filtered.length} items loaded</p>
        )}

        {filtered.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-12">No {dept} found matching "{search}"</p>
        )}
      </div>
    </DashboardLayout>
  );
};

const ResourceListItem: React.FC<{ resource: Resource; basePath: string; navigate: ReturnType<typeof useNavigate>; index: number }> = ({
  resource, basePath, navigate, index
}) => (
  <div className="glass-card flex overflow-hidden hover:border-primary/30 transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
    <div className="w-48 h-auto flex-shrink-0 relative overflow-hidden">
      <img src={resource.image} alt={resource.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
      <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm text-xs font-mono px-2 py-0.5 rounded text-foreground">{resource.id}</div>
    </div>
    <div className="flex-1 p-4 flex flex-col justify-between">
      <div>
        <h3 className="text-sm font-semibold text-foreground">{resource.name}</h3>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{resource.description}</p>
        {resource.slotNumber && <p className="text-xs text-primary mt-1 font-mono">Slot: {resource.slotNumber}</p>}
        {resource.floor && <p className="text-xs text-muted-foreground mt-0.5">{resource.floor}</p>}
      </div>
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => navigate(`${basePath}/resource/${resource.id}`)}
          className="flex items-center gap-1.5 text-xs font-medium bg-secondary hover:bg-secondary/80 text-foreground px-3 py-2 rounded-md transition-colors"
        >
          <Info className="w-3.5 h-3.5" /> Details
        </button>
        <button
          onClick={() => navigate(`${basePath}/booking?resource=${resource.id}&name=${encodeURIComponent(resource.name)}&dept=${resource.department}`)}
          className="flex items-center gap-1.5 text-xs font-medium bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-2 rounded-md transition-colors"
        >
          <CalendarPlus className="w-3.5 h-3.5" /> Book Now
        </button>
      </div>
    </div>
  </div>
);

export default ResourceListPage;
