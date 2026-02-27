import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Upload,
  Loader,
  CheckCircle,
  AlertCircle,
  Download,
  Zap,
} from "lucide-react";

interface GenerationState {
  status: "idle" | "loading" | "completed" | "error";
  prompt: string;
  model: string;
  inputType: string;
  imageFile?: File;
  resultUrl?: string;
  jobId?: string;
  error?: string;
}

export default function GenerationInterface() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [generationType, setGenerationType] = useState<"video" | "image">("video");
  const [state, setState] = useState<GenerationState>({
    status: "idle",
    prompt: "",
    model: "ltx2",
    inputType: "text-to-video",
  });
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  // Detect generation type from URL
  useEffect(() => {
    const path = window.location.pathname;
    if (path.includes("video")) {
      setGenerationType("video");
    } else if (path.includes("image")) {
      setGenerationType("image");
    }
  }, []);

  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setState((prev) => ({ ...prev, prompt: e.target.value }));
  };

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setState((prev) => ({ ...prev, model: e.target.value }));
  };

  const handleInputTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setState((prev) => ({ ...prev, inputType: e.target.value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setState((prev) => ({ ...prev, imageFile: file }));
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!state.prompt.trim()) {
      setState((prev) => ({
        ...prev,
        status: "error",
        error: "Please enter a prompt",
      }));
      return;
    }

    setState((prev) => ({ ...prev, status: "loading", error: undefined }));

    try {
      // TODO: Replace with actual ComfyUI API call
      // const response = await fetch('/api/generate', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     prompt: state.prompt,
      //     type: generationType,
      //     model: state.model,
      //     inputType: state.inputType,
      //   })
      // });

      // For demo, simulate API call
      const jobId = `job_${Date.now()}`;
      setState((prev) => ({ ...prev, jobId, status: "loading" }));

      // Simulate polling for result
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Mock result URL
      const resultUrl = `https://via.placeholder.com/640x480?text=${generationType}+Generated`;

      // Save to projects
      const project = {
        id: jobId,
        type: generationType,
        prompt: state.prompt,
        model: state.model,
        inputType: state.inputType,
        resultUrl,
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        status: "completed",
      };

      const projects = JSON.parse(localStorage.getItem("comfyui_projects") || "[]");
      projects.unshift(project);
      localStorage.setItem("comfyui_projects", JSON.stringify(projects));

      setState((prev) => ({
        ...prev,
        status: "completed",
        resultUrl,
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        status: "error",
        error: error instanceof Error ? error.message : "Generation failed",
      }));
    }
  };

  const handleDownload = () => {
    if (state.resultUrl) {
      const a = document.createElement("a");
      a.href = state.resultUrl;
      a.download = `${generationType}_${Date.now()}`;
      a.click();
    }
  };

  const handleReset = () => {
    setState({
      status: "idle",
      prompt: "",
      model: "ltx2",
      inputType: generationType === "video" ? "text-to-video" : "text-to-image",
    });
    setUploadedImage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-2 hover:bg-background rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-foreground" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-foreground capitalize">
                {generationType} Generation
              </h1>
              <p className="text-sm text-muted-foreground">Create stunning content with AI</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-warning" />
            <span className="font-semibold text-foreground">Unlimited</span>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-1">
            <Card className="card-elegant sticky top-24">
              <h2 className="text-xl font-bold text-foreground mb-6">Generation Settings</h2>

              {/* Model Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Model
                </label>
                <select
                  value={state.model}
                  onChange={handleModelChange}
                  disabled={state.status === "loading"}
                  className="input-elegant"
                >
                  <option value="ltx2">LTX2 (Recommended)</option>
                  <option value="ltx1">LTX1</option>
                  <option value="flux">Flux</option>
                </select>
              </div>

              {/* Input Type Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Input Type
                </label>
                <select
                  value={state.inputType}
                  onChange={handleInputTypeChange}
                  disabled={state.status === "loading"}
                  className="input-elegant"
                >
                  {generationType === "video" ? (
                    <>
                      <option value="text-to-video">Text to Video</option>
                      <option value="image-to-video">Image to Video</option>
                    </>
                  ) : (
                    <>
                      <option value="text-to-image">Text to Image</option>
                      <option value="image-to-image">Image to Image</option>
                    </>
                  )}
                </select>
              </div>

              {/* Image Upload (if needed) */}
              {state.inputType.includes("image-to") && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Upload Image
                  </label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-accent transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={state.status === "loading"}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer block">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm font-medium text-foreground">Click to upload</p>
                      <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                    </label>
                  </div>
                  {uploadedImage && (
                    <div className="mt-4">
                      <img
                        src={uploadedImage}
                        alt="Uploaded"
                        className="w-full rounded-lg border border-border"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Prompt Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Prompt
                </label>
                <textarea
                  value={state.prompt}
                  onChange={handlePromptChange}
                  disabled={state.status === "loading"}
                  placeholder={`Describe the ${generationType} you want to create...`}
                  className="input-elegant min-h-32 resize-none"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Be specific and detailed for better results
                </p>
              </div>

              {/* Error Message */}
              {state.error && (
                <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-destructive">{state.error}</p>
                </div>
              )}

              {/* Generate Button */}
              <Button
                onClick={handleGenerate}
                disabled={state.status === "loading" || !state.prompt.trim()}
                className="w-full btn-primary mb-3 flex items-center justify-center gap-2"
              >
                {state.status === "loading" ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Generate {generationType.charAt(0).toUpperCase() + generationType.slice(1)}
                  </>
                )}
              </Button>

              {state.status === "completed" && (
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="w-full"
                >
                  Create Another
                </Button>
              )}
            </Card>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-2">
            <Card className="card-elegant min-h-96 flex flex-col items-center justify-center">
              {state.status === "idle" && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {generationType === "video" ? (
                      <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    ) : (
                      <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Ready to Create
                  </h3>
                  <p className="text-muted-foreground">
                    Fill in the settings and click generate to create your {generationType}
                  </p>
                </div>
              )}

              {state.status === "loading" && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <Loader className="w-8 h-8 text-accent animate-spin" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Generating Your {generationType.charAt(0).toUpperCase() + generationType.slice(1)}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    This usually takes 30-60 seconds. Please don't refresh the page.
                  </p>
                  <div className="w-full bg-border rounded-full h-2">
                    <div className="bg-accent h-2 rounded-full animate-pulse" style={{ width: "60%" }}></div>
                  </div>
                </div>
              )}

              {state.status === "completed" && state.resultUrl && (
                <div className="w-full">
                  <div className="mb-6">
                    {generationType === "video" ? (
                      <video
                        src={state.resultUrl}
                        controls
                        className="w-full rounded-lg border border-border"
                      />
                    ) : (
                      <img
                        src={state.resultUrl}
                        alt="Generated"
                        className="w-full rounded-lg border border-border"
                      />
                    )}
                  </div>
                  <div className="flex gap-4">
                    <Button onClick={handleDownload} className="flex-1 btn-primary flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </Button>
                    <Button onClick={handleReset} variant="outline" className="flex-1">
                      Create Another
                    </Button>
                  </div>
                  <div className="mt-4 p-4 bg-accent/5 border border-accent/20 rounded-lg flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Generation Complete!</p>
                      <p className="text-sm text-muted-foreground">
                        Your {generationType} has been saved to your projects.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {state.status === "error" && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="w-8 h-8 text-destructive" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Generation Failed
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {state.error || "An error occurred during generation. Please try again."}
                  </p>
                  <Button onClick={handleReset} className="btn-primary">
                    Try Again
                  </Button>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
