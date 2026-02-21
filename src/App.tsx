import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import SystemAdminDashboard from "./pages/SystemAdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import Booking from "./pages/Booking";
import ResourceListPage from "./pages/ResourceListPage";
import ResourceDetailPage from "./pages/ResourceDetailPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <NotificationProvider>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Admin routes */}
              <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/booking" element={<ProtectedRoute allowedRoles={["admin"]}><Booking /></ProtectedRoute>} />
              <Route path="/admin/resources/:department" element={<ProtectedRoute allowedRoles={["admin"]}><ResourceListPage /></ProtectedRoute>} />
              <Route path="/admin/resource/:resourceId" element={<ProtectedRoute allowedRoles={["admin"]}><ResourceDetailPage /></ProtectedRoute>} />

              {/* System Admin routes */}
              <Route path="/system-admin" element={<ProtectedRoute allowedRoles={["system_admin"]}><SystemAdminDashboard /></ProtectedRoute>} />
              <Route path="/system-admin/booking" element={<ProtectedRoute allowedRoles={["system_admin"]}><Booking /></ProtectedRoute>} />
              <Route path="/system-admin/resources/:department" element={<ProtectedRoute allowedRoles={["system_admin"]}><ResourceListPage /></ProtectedRoute>} />
              <Route path="/system-admin/resource/:resourceId" element={<ProtectedRoute allowedRoles={["system_admin"]}><ResourceDetailPage /></ProtectedRoute>} />

              {/* User routes */}
              <Route path="/dashboard" element={<ProtectedRoute allowedRoles={["user"]}><UserDashboard /></ProtectedRoute>} />
              <Route path="/dashboard/booking" element={<ProtectedRoute allowedRoles={["user"]}><Booking /></ProtectedRoute>} />
              <Route path="/dashboard/resources/:department" element={<ProtectedRoute allowedRoles={["user"]}><ResourceListPage /></ProtectedRoute>} />
              <Route path="/dashboard/resource/:resourceId" element={<ProtectedRoute allowedRoles={["user"]}><ResourceDetailPage /></ProtectedRoute>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </NotificationProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
