import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth, ROLE_ROUTES, UserRole } from "../contexts/AuthContext";
import { Department } from "../data/mockData";
import { UserPlus, Mail, Lock, User, ArrowRight, Check, X, Building2 } from "lucide-react";

const ROLES: { value: UserRole; label: string }[] = [
  { value: "admin", label: "Admin" },
  { value: "system_admin", label: "System Admin" },
  { value: "user", label: "User" },
];

const DEPARTMENTS: { value: Department; label: string }[] = [
  { value: "rooms", label: "Rooms" },
  { value: "desks", label: "Desks" },
  { value: "parking", label: "Parking" },
];

interface ValidationRule {
  label: string;
  test: (val: string) => boolean;
}

const PASSWORD_RULES: ValidationRule[] = [
  { label: "At least 8 characters", test: v => v.length >= 8 },
  { label: "One uppercase letter", test: v => /[A-Z]/.test(v) },
  { label: "One lowercase letter", test: v => /[a-z]/.test(v) },
  { label: "One number", test: v => /[0-9]/.test(v) },
  { label: "One special character (!@#$%^&*)", test: v => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(v) },
];

const Register: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<UserRole>("user");
  const [department, setDepartment] = useState<Department>("rooms");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const passwordChecks = useMemo(() => PASSWORD_RULES.map(r => ({ ...r, passed: r.test(password) })), [password]);
  const allPasswordValid = passwordChecks.every(c => c.passed);
  const passwordsMatch = password === confirmPassword && confirmPassword.length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!allPasswordValid) { setError("Password doesn't meet requirements"); return; }
    if (!passwordsMatch) { setError("Passwords don't match"); return; }
    setLoading(true);
    try {
      await register(name, email, password, role, role === "system_admin" ? department : undefined);
      navigate(ROLE_ROUTES[role]);
    } catch {
      setError("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">W</span>
            </div>
            <span className="text-foreground font-semibold text-xl">Workspace</span>
          </div>
          <h1 className="text-2xl font-semibold text-foreground mb-2">Create your account</h1>
          <p className="text-muted-foreground text-sm">Get started with Workspace</p>
        </div>

        <div className="glass-card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-md p-3">{error}</div>
            )}

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="text" value={name} onChange={e => setName(e.target.value)}
                  className="w-full bg-secondary border border-border rounded-md pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="John Doe" required />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full bg-secondary border border-border rounded-md pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="you@example.com" required />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full bg-secondary border border-border rounded-md pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="••••••••" required />
              </div>
              {password.length > 0 && (
                <div className="mt-2 space-y-1">
                  {passwordChecks.map((c, i) => (
                    <div key={i} className="flex items-center gap-2">
                      {c.passed ? <Check className="w-3.5 h-3.5 text-success" /> : <X className="w-3.5 h-3.5 text-destructive" />}
                      <span className={`text-xs ${c.passed ? "text-success" : "text-muted-foreground"}`}>{c.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                  className="w-full bg-secondary border border-border rounded-md pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="••••••••" required />
              </div>
              {confirmPassword.length > 0 && (
                <div className="flex items-center gap-2 mt-1.5">
                  {passwordsMatch ? <Check className="w-3.5 h-3.5 text-success" /> : <X className="w-3.5 h-3.5 text-destructive" />}
                  <span className={`text-xs ${passwordsMatch ? "text-success" : "text-destructive"}`}>
                    {passwordsMatch ? "Passwords match" : "Passwords don't match"}
                  </span>
                </div>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Role</label>
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map(r => (
                  <button key={r.value} type="button" onClick={() => setRole(r.value)}
                    className={`p-3 rounded-md border text-center transition-all duration-200 ${
                      role === r.value ? "border-primary bg-primary/10 text-foreground scale-[1.02]" : "border-border bg-secondary text-muted-foreground hover:border-muted-foreground/30"
                    }`}>
                    <span className="block text-xs font-medium">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Department (only for system_admin) */}
            {role === "system_admin" && (
              <div className="animate-fade-in">
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  <Building2 className="w-4 h-4 inline mr-1" />
                  Department
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {DEPARTMENTS.map(d => (
                    <button key={d.value} type="button" onClick={() => setDepartment(d.value)}
                      className={`p-3 rounded-md border text-center transition-all duration-200 ${
                        department === d.value ? "border-primary bg-primary/10 text-foreground scale-[1.02]" : "border-border bg-secondary text-muted-foreground hover:border-muted-foreground/30"
                      }`}>
                      <span className="block text-xs font-medium">{d.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button type="submit" disabled={loading || !allPasswordValid || !passwordsMatch}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 rounded-md transition-colors flex items-center justify-center gap-2 text-sm disabled:opacity-50">
              {loading ? "Creating account..." : "Create account"}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
