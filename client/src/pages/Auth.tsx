import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Lock, User, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

function LoginPage({ onSwitchToSignup }: { onSwitchToSignup: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [, navigate] = useLocation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validate email is Gmail
    if (!email.endsWith("@gmail.com")) {
      setError("Please use a Gmail account (email@gmail.com)");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      setLoading(false);
      return;
    }

    // Simulate login - in real app, call backend API
    const users = JSON.parse(localStorage.getItem("comfyui_all_users") || "[]");
    const user = users.find((u: any) => u.email === email);

    if (!user) {
      setError("Account not found or not yet approved by admin");
      setLoading(false);
      return;
    }

    // Store current user session
    localStorage.setItem("comfyui_current_user", JSON.stringify(user));
    localStorage.setItem("comfyui_user_session", "true");

    setLoading(false);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-8 flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>

        <Card className="card-elegant">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6 text-accent-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
            <p className="text-muted-foreground">Sign in to your ComfyUI account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Gmail Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@gmail.com"
                  className="input-elegant pl-10"
                  required
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">Gmail accounts only</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-elegant pl-10"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border" />
                Remember me
              </label>
              <a href="#" className="text-sm text-accent hover:underline">
                Forgot password?
              </a>
            </div>

            <Button type="submit" className="w-full btn-primary" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <button
              onClick={onSwitchToSignup}
              className="text-accent hover:underline font-medium cursor-pointer"
            >
              Sign up
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

function SignupPage({ onSwitchToLogin }: { onSwitchToLogin: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [, navigate] = useLocation();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validate email is Gmail
    if (!email.endsWith("@gmail.com")) {
      setError("Please use a Gmail account (email@gmail.com)");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      setLoading(false);
      return;
    }

    if (!name.trim()) {
      setError("Full name is required");
      setLoading(false);
      return;
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem("comfyui_all_users") || "[]");
    const pending = JSON.parse(localStorage.getItem("comfyui_pending_users") || "[]");

    if (users.find((u: any) => u.email === email) || pending.find((u: any) => u.email === email)) {
      setError("This email is already registered");
      setLoading(false);
      return;
    }

    // Add to pending users
    const newPendingUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In real app, this should be hashed on backend
      createdAt: new Date().toISOString(),
    };

    const updatedPending = [...pending, newPendingUser];
    localStorage.setItem("comfyui_pending_users", JSON.stringify(updatedPending));

    setSuccess(true);
    setLoading(false);

    // Redirect to login after 3 seconds
    setTimeout(() => {
      onSwitchToLogin();
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-8 flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Button>

        <Card className="card-elegant">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
              <User className="w-6 h-6 text-accent-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Create Account</h1>
            <p className="text-muted-foreground">Join ComfyUI and start generating</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-6">
            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
                {error}
              </div>
            )}

            {success && (
              <div className="p-4 bg-green-100 border border-green-300 rounded-lg text-green-700 text-sm">
                <p className="font-semibold mb-1">Account created successfully!</p>
                <p>Your account is pending admin approval. You'll be redirected to login shortly...</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="input-elegant pl-10"
                  required
                  disabled={success}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Gmail Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@gmail.com"
                  className="input-elegant pl-10"
                  required
                  disabled={success}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">Gmail accounts only</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-elegant pl-10"
                  required
                  disabled={success}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">At least 8 characters</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-elegant pl-10"
                  required
                  disabled={success}
                />
              </div>
            </div>

            <label className="flex items-start gap-3 text-sm text-muted-foreground cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-border mt-1" required disabled={success} />
              <span>
                I agree to the{" "}
                <a href="#" className="text-accent hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-accent hover:underline">
                  Privacy Policy
                </a>
              </span>
            </label>

            <Button type="submit" className="w-full btn-primary" disabled={success || loading}>
              {loading ? "Creating Account..." : success ? "Account Created - Redirecting..." : "Create Account"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <button
              onClick={onSwitchToLogin}
              className="text-accent hover:underline font-medium cursor-pointer"
            >
              Sign in
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function Auth() {
  const [showSignup, setShowSignup] = useState(false);

  return showSignup ? (
    <SignupPage onSwitchToLogin={() => setShowSignup(false)} />
  ) : (
    <LoginPage onSwitchToSignup={() => setShowSignup(true)} />
  );
}
