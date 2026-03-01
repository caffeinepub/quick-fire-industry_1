import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Flame, Loader2, Lock, User } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "QuickFire2024!";
const TOKEN_KEY = "qfi_admin_token";
const TOKEN_VALUE = "qfi-admin-authenticated";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate a brief authentication delay
    setTimeout(() => {
      if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        localStorage.setItem(TOKEN_KEY, TOKEN_VALUE);
        navigate("/admin");
      } else {
        setError("Invalid username or password. Please try again.");
      }
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-dark-base flex items-center justify-center px-4">
      {/* Background texture */}
      <div className="absolute inset-0 industrial-stripes opacity-30" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.65 0.22 40 / 0.06) 0%, transparent 65%)",
        }}
      />

      {/* Login card */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-sm bg-fire-orange/10 border border-fire-orange/30 mb-5">
            <Flame className="w-7 h-7 text-fire-orange animate-pulse-fire" />
          </div>
          <h1 className="font-display text-3xl font-extrabold text-foreground tracking-tight">
            Quick Fire Industry
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground font-sans">
            Admin Dashboard — Restricted Access
          </p>
        </div>

        {/* Card */}
        <div className="bg-dark-surface border border-border rounded-sm card-elevated p-8">
          <h2 className="font-display text-lg font-bold text-foreground mb-6 flex items-center gap-2">
            <Lock className="w-4 h-4 text-fire-orange" />
            Sign In to Admin Panel
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label
                htmlFor="username"
                className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70"
              >
                Username
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  required
                  className="pl-9 bg-dark-elevated border-border focus:border-fire-orange/60 focus:ring-fire-orange/20 text-foreground placeholder:text-muted-foreground rounded-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="password"
                className="text-xs font-display font-bold uppercase tracking-widest text-foreground/70"
              >
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  className="pl-9 bg-dark-elevated border-border focus:border-fire-orange/60 focus:ring-fire-orange/20 text-foreground placeholder:text-muted-foreground rounded-sm"
                />
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/30 rounded-sm">
                <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-xs text-destructive font-sans">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-fire-orange hover:bg-fire-red text-primary-foreground font-display font-bold tracking-wide uppercase py-5 text-sm transition-all duration-300 hover:shadow-fire-sm disabled:opacity-60 mt-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  <Flame className="w-4 h-4 mr-2" />
                  Sign In
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Back link */}
        <p className="text-center mt-5 text-xs text-muted-foreground font-sans">
          <a
            href="/"
            className="text-fire-orange/70 hover:text-fire-orange transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-fire-orange rounded"
          >
            ← Back to Website
          </a>
        </p>
      </div>
    </div>
  );
}
