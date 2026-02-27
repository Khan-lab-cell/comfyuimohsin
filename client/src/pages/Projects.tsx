import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Download,
  Trash2,
  Clock,
  Video,
  Image as ImageIcon,
  AlertCircle,
} from "lucide-react";

interface Project {
  id: string;
  type: "video" | "image";
  prompt: string;
  model: string;
  inputType: string;
  resultUrl?: string;
  createdAt: string;
  expiresAt: string;
  status: string;
}

export default function Projects() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [timeRemaining, setTimeRemaining] = useState<Record<string, string>>({});

  useEffect(() => {
    const storedProjects = localStorage.getItem("comfyui_projects");
    if (storedProjects) {
      setProjects(JSON.parse(storedProjects));
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining: Record<string, string> = {};
      projects.forEach((project) => {
        const expiresAt = new Date(project.expiresAt).getTime();
        const now = new Date().getTime();
        const diff = expiresAt - now;

        if (diff <= 0) {
          remaining[project.id] = "Expired";
        } else {
          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);
          remaining[project.id] = `${hours}h ${minutes}m ${seconds}s`;
        }
      });
      setTimeRemaining(remaining);
    }, 1000);

    return () => clearInterval(interval);
  }, [projects]);

  const handleDelete = (id: string) => {
    const updated = projects.filter((p) => p.id !== id);
    setProjects(updated);
    localStorage.setItem("comfyui_projects", JSON.stringify(updated));
  };

  const handleDownload = (project: Project) => {
    if (project.resultUrl) {
      const a = document.createElement("a");
      a.href = project.resultUrl;
      a.download = `${project.type}_${project.id}`;
      a.click();
    }
  };

  const isExpired = (expiresAt: string) => {
    return new Date(expiresAt).getTime() < new Date().getTime();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card">
      <div className="sticky top-0 z-40 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center gap-4 py-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 hover:bg-background rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Projects</h1>
            <p className="text-sm text-muted-foreground">
              View and manage your generated content
            </p>
          </div>
        </div>
      </div>

      <div className="container py-8">
        {projects.length === 0 ? (
          <Card className="card-elegant text-center py-16">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              No Projects Yet
            </h2>
            <p className="text-muted-foreground mb-8">
              Start creating videos and images to see them here
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => navigate("/generate/video")}
                className="btn-primary"
              >
                Create Video
              </Button>
              <Button
                onClick={() => navigate("/generate/image")}
                variant="outline"
              >
                Create Image
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            <Card className="card-elegant bg-accent/5 border-accent/20 flex items-start gap-3">
              <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">
                  Projects auto-delete after 1 hour
                </p>
                <p className="text-sm text-muted-foreground">
                  Download your content before it expires
                </p>
              </div>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => {
                const expired = isExpired(project.expiresAt);
                const remaining = timeRemaining[project.id] || "Calculating...";

                return (
                  <Card
                    key={project.id}
                    className={`card-elegant flex flex-col ${
                      expired ? "opacity-60" : ""
                    }`}
                  >
                    <div className="relative mb-4 aspect-video bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg overflow-hidden group">
                      {project.resultUrl && !expired ? (
                        project.type === "video" ? (
                          <video
                            src={project.resultUrl}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <img
                            src={project.resultUrl}
                            alt="Project"
                            className="w-full h-full object-cover"
                          />
                        )
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          {project.type === "video" ? (
                            <Video className="w-8 h-8 text-accent/50" />
                          ) : (
                            <ImageIcon className="w-8 h-8 text-accent/50" />
                          )}
                        </div>
                      )}

                      {expired && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <div className="text-center">
                            <AlertCircle className="w-8 h-8 text-white mx-auto mb-2" />
                            <p className="text-white font-medium">Expired</p>
                          </div>
                        </div>
                      )}

                      <div className="absolute top-2 right-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium capitalize">
                          {project.type === "video" ? (
                            <Video className="w-3 h-3" />
                          ) : (
                            <ImageIcon className="w-3 h-3" />
                          )}
                          {project.type}
                        </span>
                      </div>
                    </div>

                    <div className="flex-grow mb-4">
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                        {project.prompt}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>
                          {new Date(project.createdAt).toLocaleDateString()} at{" "}
                          {new Date(project.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>

                    <div className="mb-4 p-3 bg-background rounded-lg border border-border">
                      <p className="text-xs text-muted-foreground mb-1">
                        Time Remaining
                      </p>
                      <p
                        className={`font-mono font-semibold ${
                          expired
                            ? "text-destructive"
                            : remaining.includes("h 0m")
                            ? "text-warning"
                            : "text-accent"
                        }`}
                      >
                        {remaining}
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        onClick={() => handleDownload(project)}
                        disabled={expired}
                        className="flex-1 btn-primary flex items-center justify-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </Button>
                      <Button
                        onClick={() => handleDelete(project.id)}
                        variant="outline"
                        className="flex-1 text-destructive hover:bg-destructive/10 flex items-center justify-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
