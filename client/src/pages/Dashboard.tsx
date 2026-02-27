import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Home,
  FileText,
  Settings,
  LogOut,
  Video,
  Image,
  Clock,
  Zap,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

interface UserData {
  id: string;
  name: string;
  email: string;
  isVerified: boolean;
  credits: number;
  subscriptionPlan: string;
  subscriptionEndDate: string;
}

interface Project {
  id: string;
  type: "video" | "image";
  prompt: string;
  createdAt: string;
  expiresAt: string;
  resultUrl?: string;
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [daysRemaining, setDaysRemaining] = useState(0);

  useEffect(() => {
    // Load user data from localStorage (demo)
    const storedUser = localStorage.getItem("comfyui_user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUserData(parsedUser);

      // Calculate days remaining
      if (parsedUser.subscriptionEndDate) {
        const endDate = new Date(parsedUser.subscriptionEndDate);
        const today = new Date();
        const daysLeft = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        setDaysRemaining(Math.max(0, daysLeft));
      }
    }

    // Load projects from localStorage
    const storedProjects = localStorage.getItem("comfyui_projects");
    if (storedProjects) {
      setProjects(JSON.parse(storedProjects));
    }
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="card-elegant max-w-md">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Not Authenticated</h2>
            <p className="text-muted-foreground mb-6">Please log in to access your dashboard.</p>
            <Button onClick={() => navigate("/")} className="btn-primary">
              Go to Home
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (userData && !userData.isVerified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-card flex items-center justify-center p-4">
        <Card className="card-elegant max-w-md">
          <div className="text-center">
            <Clock className="w-12 h-12 text-warning mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Awaiting Admin Approval</h2>
            <p className="text-muted-foreground mb-6">
              Your account has been created successfully. An administrator will review your application shortly.
            </p>
            <Button onClick={logout} variant="outline" className="w-full">
              Sign Out
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="md:hidden sticky top-0 z-40 bg-card border-b border-border p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-accent" />
          <span className="font-bold text-foreground">ComfyUI</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 hover:bg-background rounded-lg transition-colors"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div
          className={`${
            sidebarOpen ? "block" : "hidden"
          } md:block fixed md:relative w-64 h-screen bg-card border-r border-border overflow-y-auto z-30`}
        >
          <div className="p-6">
            <div className="hidden md:flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-bold text-foreground">ComfyUI</span>
            </div>

            {/* User Profile */}
            <div className="bg-background rounded-lg p-4 mb-8">
              <p className="text-sm text-muted-foreground mb-1">Logged in as</p>
              <p className="font-semibold text-foreground">{userData?.name || user.name}</p>
              <p className="text-xs text-muted-foreground">{userData?.email || user.email}</p>
            </div>

            {/* Navigation */}
            <nav className="space-y-2 mb-8">
              <button
                onClick={() => {
                  setSidebarOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-accent text-accent-foreground font-medium transition-colors"
              >
                <Home className="w-5 h-5" />
                Dashboard
              </button>
              <button
                onClick={() => navigate("/projects")}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-background transition-colors"
              >
                <FileText className="w-5 h-5" />
                My Projects
              </button>
              <button
                onClick={() => navigate("/pricing")}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-background transition-colors"
              >
                <Zap className="w-5 h-5" />
                Pricing Plans
              </button>
              <button
                onClick={() => navigate("/settings")}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-background transition-colors"
              >
                <Settings className="w-5 h-5" />
                Settings
              </button>
            </nav>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back, {userData?.name || user.name}!</h1>
              <p className="text-muted-foreground">Create amazing videos and images with AI</p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* Plan Status */}
              <Card className="card-elegant">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Current Plan</p>
                    <p className="text-2xl font-bold text-foreground capitalize">
                      {userData?.subscriptionPlan || "Free"}
                    </p>
                  </div>
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <p className="text-xs text-muted-foreground">
                  {userData?.subscriptionPlan === "professional"
                    ? "Unlimited generations"
                    : "Limited generations"}
                </p>
              </Card>

              {/* Days Remaining */}
              <Card className="card-elegant">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Days Remaining</p>
                    <p className="text-2xl font-bold text-foreground">{daysRemaining}</p>
                  </div>
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <p className="text-xs text-muted-foreground">Until plan expires</p>
              </Card>

              {/* Credits */}
              <Card className="card-elegant">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Credits</p>
                    <p className="text-2xl font-bold text-foreground">{userData?.credits || 0}</p>
                  </div>
                  <Zap className="w-6 h-6 text-warning" />
                </div>
                <p className="text-xs text-muted-foreground">Available for use</p>
              </Card>
            </div>

            {/* Generation Boxes */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Video Generation */}
              <Card
                onClick={() => navigate("/generate/video")}
                className="card-elegant card-hover cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Video Generation</h3>
                    <p className="text-muted-foreground">Create stunning AI videos</p>
                  </div>
                  <Video className="w-8 h-8 text-accent" />
                </div>
                <div className="flex items-center gap-2 text-accent text-sm font-medium">
                  Start Generating <ChevronRight className="w-4 h-4" />
                </div>
              </Card>

              {/* Image Generation */}
              <Card
                onClick={() => navigate("/generate/image")}
                className="card-elegant card-hover cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">Image Generation</h3>
                    <p className="text-muted-foreground">Create beautiful AI images</p>
                  </div>
                  <Image className="w-8 h-8 text-accent" />
                </div>
                <div className="flex items-center gap-2 text-accent text-sm font-medium">
                  Start Generating <ChevronRight className="w-4 h-4" />
                </div>
              </Card>
            </div>

            {/* Recent Projects */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Recent Projects</h2>
                <Button onClick={() => navigate("/projects")} variant="outline" className="text-accent">
                  View All
                </Button>
              </div>

              {projects.length === 0 ? (
                <Card className="card-elegant text-center py-12">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground mb-4">No projects yet. Start creating!</p>
                  <div className="flex gap-4 justify-center">
                    <Button onClick={() => navigate("/generate/video")} className="btn-primary">
                      Create Video
                    </Button>
                    <Button onClick={() => navigate("/generate/image")} variant="outline">
                      Create Image
                    </Button>
                  </div>
                </Card>
              ) : (
                <div className="grid md:grid-cols-3 gap-6">
                  {projects.slice(0, 3).map((project) => (
                    <Card key={project.id} className="card-elegant">
                      <div className="aspect-video bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg mb-4 flex items-center justify-center">
                        {project.type === "video" ? (
                          <Video className="w-8 h-8 text-accent/50" />
                        ) : (
                          <Image className="w-8 h-8 text-accent/50" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{project.prompt}</p>
                      <p className="text-xs text-muted-foreground mb-4">
                        {new Date(project.createdAt).toLocaleDateString()}
                      </p>
                      <Button variant="outline" className="w-full text-sm">
                        View
                      </Button>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
