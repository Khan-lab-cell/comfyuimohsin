import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import { LogOut, Users, CheckCircle, XCircle, Trash2, Plus, BarChart3, AlertCircle, Lock } from "lucide-react";

interface PendingUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface AdminUser {
  id: string;
  name: string;
  email: string;
  credits: number;
  isVerified: boolean;
  videosGenerated: number;
  imagesGenerated: number;
}

export default function AdminPanel() {
  const [, navigate] = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [pendingUsers, setPendingUsers] = useState<PendingUser[]>([]);
  const [allUsers, setAllUsers] = useState<AdminUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [creditsToAdd, setCreditsToAdd] = useState(0);
  const [activeTab, setActiveTab] = useState<"pending" | "users" | "stats">("pending");

  useEffect(() => {
    const adminAuth = localStorage.getItem("comfyui_admin_auth");
    if (adminAuth === "true") {
      setIsAuthenticated(true);
      loadData();
    }
  }, []);

  const loadData = () => {
    const users = JSON.parse(localStorage.getItem("comfyui_all_users") || "[]");
    const pending = JSON.parse(localStorage.getItem("comfyui_pending_users") || "[]");
    setPendingUsers(pending);
    setAllUsers(users);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === "admin123") {
      setIsAuthenticated(true);
      localStorage.setItem("comfyui_admin_auth", "true");
      loadData();
    } else {
      alert("Invalid password");
    }
  };

  const handleApproveUser = (userId: string) => {
    const user = pendingUsers.find((u) => u.id === userId);
    if (user) {
      const newUser: AdminUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        credits: 0,
        isVerified: true,
        videosGenerated: 0,
        imagesGenerated: 0,
      };

      const updated = pendingUsers.filter((u) => u.id !== userId);
      setPendingUsers(updated);
      setAllUsers([...allUsers, newUser]);

      localStorage.setItem("comfyui_pending_users", JSON.stringify(updated));
      localStorage.setItem("comfyui_all_users", JSON.stringify([...allUsers, newUser]));
    }
  };

  const handleRejectUser = (userId: string) => {
    const updated = pendingUsers.filter((u) => u.id !== userId);
    setPendingUsers(updated);
    localStorage.setItem("comfyui_pending_users", JSON.stringify(updated));
  };

  const handleDeleteUser = (userId: string) => {
    const updated = allUsers.filter((u) => u.id !== userId);
    setAllUsers(updated);
    localStorage.setItem("comfyui_all_users", JSON.stringify(updated));
  };

  const handleAddCredits = () => {
    if (selectedUser && creditsToAdd > 0) {
      const updated = allUsers.map((u) =>
        u.id === selectedUser ? { ...u, credits: u.credits + creditsToAdd } : u
      );
      setAllUsers(updated);
      localStorage.setItem("comfyui_all_users", JSON.stringify(updated));
      setSelectedUser(null);
      setCreditsToAdd(0);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("comfyui_admin_auth");
    navigate("/");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-card flex items-center justify-center p-4">
        <Card className="card-elegant max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6 text-accent-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Panel</h1>
            <p className="text-muted-foreground">Restricted access - admin login required</p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Admin Password
              </label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Enter admin password"
                className="input-elegant"
                required
              />
              <p className="text-xs text-muted-foreground mt-2">Demo password: admin123</p>
            </div>

            <Button type="submit" className="w-full btn-primary">
              Login as Admin
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Button onClick={() => navigate("/")} variant="outline" className="w-full">
              Back to Home
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const totalVideos = allUsers.reduce((sum, u) => sum + u.videosGenerated, 0);
  const totalImages = allUsers.reduce((sum, u) => sum + u.imagesGenerated, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card">
      <div className="sticky top-0 z-40 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-sm text-muted-foreground">Manage users and platform statistics</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="text-destructive hover:bg-destructive/10 flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="card-elegant">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Users</p>
                <p className="text-3xl font-bold text-foreground">{allUsers.length}</p>
              </div>
              <Users className="w-6 h-6 text-accent" />
            </div>
            <p className="text-xs text-muted-foreground">{pendingUsers.length} pending approval</p>
          </Card>

          <Card className="card-elegant">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pending Users</p>
                <p className="text-3xl font-bold text-foreground">{pendingUsers.length}</p>
              </div>
              <AlertCircle className="w-6 h-6 text-warning" />
            </div>
            <p className="text-xs text-muted-foreground">Awaiting verification</p>
          </Card>

          <Card className="card-elegant">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Videos Generated</p>
                <p className="text-3xl font-bold text-foreground">{totalVideos}</p>
              </div>
              <BarChart3 className="w-6 h-6 text-accent" />
            </div>
            <p className="text-xs text-muted-foreground">Total platform videos</p>
          </Card>

          <Card className="card-elegant">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Images Generated</p>
                <p className="text-3xl font-bold text-foreground">{totalImages}</p>
              </div>
              <BarChart3 className="w-6 h-6 text-accent" />
            </div>
            <p className="text-xs text-muted-foreground">Total platform images</p>
          </Card>
        </div>

        <div className="flex gap-4 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab("pending")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "pending"
                ? "border-accent text-accent"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Pending Users ({pendingUsers.length})
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "users"
                ? "border-accent text-accent"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            All Users ({allUsers.length})
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "stats"
                ? "border-accent text-accent"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Statistics
          </button>
        </div>

        {activeTab === "pending" && (
          <div className="space-y-4">
            {pendingUsers.length === 0 ? (
              <Card className="card-elegant text-center py-12">
                <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">No pending users. All applications have been reviewed.</p>
              </Card>
            ) : (
              pendingUsers.map((user) => (
                <Card key={user.id} className="card-elegant">
                  <div className="flex items-start justify-between">
                    <div className="flex-grow">
                      <h3 className="font-semibold text-foreground mb-1">{user.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{user.email}</p>
                      <p className="text-xs text-muted-foreground">
                        Applied on {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleApproveUser(user.id)}
                        className="btn-primary flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </Button>
                      <Button
                        onClick={() => handleRejectUser(user.id)}
                        variant="outline"
                        className="text-destructive hover:bg-destructive/10 flex items-center gap-2"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {activeTab === "users" && (
          <div className="space-y-4">
            {allUsers.length === 0 ? (
              <Card className="card-elegant text-center py-12">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">No approved users yet.</p>
              </Card>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-4 px-4 font-semibold text-foreground">Name</th>
                      <th className="text-left py-4 px-4 font-semibold text-foreground">Email</th>
                      <th className="text-center py-4 px-4 font-semibold text-foreground">Credits</th>
                      <th className="text-center py-4 px-4 font-semibold text-foreground">Videos</th>
                      <th className="text-center py-4 px-4 font-semibold text-foreground">Images</th>
                      <th className="text-center py-4 px-4 font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((user) => (
                      <tr key={user.id} className="border-b border-border hover:bg-background/50">
                        <td className="py-4 px-4 text-foreground">{user.name}</td>
                        <td className="py-4 px-4 text-muted-foreground">{user.email}</td>
                        <td className="text-center py-4 px-4 text-foreground font-semibold">{user.credits}</td>
                        <td className="text-center py-4 px-4 text-muted-foreground">{user.videosGenerated}</td>
                        <td className="text-center py-4 px-4 text-muted-foreground">{user.imagesGenerated}</td>
                        <td className="text-center py-4 px-4">
                          <div className="flex gap-2 justify-center">
                            <Button
                              onClick={() => setSelectedUser(user.id)}
                              variant="outline"
                              className="text-sm"
                            >
                              <Plus className="w-3 h-3 mr-1" />
                              Credits
                            </Button>
                            <Button
                              onClick={() => handleDeleteUser(user.id)}
                              variant="outline"
                              className="text-destructive hover:bg-destructive/10 text-sm"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {selectedUser && (
              <Card className="card-elegant border-2 border-accent">
                <h3 className="font-semibold text-foreground mb-4">Add Credits to User</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Amount</label>
                    <input
                      type="number"
                      value={creditsToAdd}
                      onChange={(e) => setCreditsToAdd(parseInt(e.target.value) || 0)}
                      placeholder="Enter credits to add"
                      className="input-elegant"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleAddCredits} className="btn-primary">
                      Add Credits
                    </Button>
                    <Button onClick={() => setSelectedUser(null)} variant="outline">
                      Cancel
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}

        {activeTab === "stats" && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="card-elegant">
              <h3 className="font-semibold text-foreground mb-6">Top Users by Videos</h3>
              <div className="space-y-4">
                {allUsers
                  .sort((a, b) => b.videosGenerated - a.videosGenerated)
                  .slice(0, 5)
                  .map((user, idx) => (
                    <div key={user.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">
                          {idx + 1}. {user.name}
                        </p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                      <span className="font-bold text-accent">{user.videosGenerated}</span>
                    </div>
                  ))}
              </div>
            </Card>

            <Card className="card-elegant">
              <h3 className="font-semibold text-foreground mb-6">Top Users by Images</h3>
              <div className="space-y-4">
                {allUsers
                  .sort((a, b) => b.imagesGenerated - a.imagesGenerated)
                  .slice(0, 5)
                  .map((user, idx) => (
                    <div key={user.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">
                          {idx + 1}. {user.name}
                        </p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                      <span className="font-bold text-accent">{user.imagesGenerated}</span>
                    </div>
                  ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
