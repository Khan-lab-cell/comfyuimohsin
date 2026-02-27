import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { ArrowRight, CheckCircle, Play, Zap } from "lucide-react";
import { useLocation } from "wouter";

export default function Landing() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate("/dashboard");
    } else {
      window.location.href = getLoginUrl();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">ComfyUI</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
              Testimonials
            </a>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Button onClick={() => navigate("/dashboard")} className="bg-accent text-accent-foreground">
                Dashboard
              </Button>
            ) : (
              <>
                <Button variant="outline" onClick={() => (window.location.href = getLoginUrl())}>
                  Login
                </Button>
                <Button className="bg-accent text-accent-foreground" onClick={() => (window.location.href = getLoginUrl())}>
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-20 md:py-32 animate-fade-in">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              AI Video & Image Generation Made <span className="text-accent">Affordable</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Generate stunning videos and images using advanced AI models. Starting at just 1000 PKR per month for unlimited generation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button onClick={handleGetStarted} className="btn-primary flex items-center gap-2">
                Get Started Free <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="btn-outline">
                <Play className="w-4 h-4 mr-2" />
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-foreground">10K+</div>
                <div className="text-sm text-muted-foreground">Videos Generated</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">2K+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent rounded-3xl blur-3xl"></div>
            <div className="relative bg-card border border-border rounded-3xl p-8 shadow-xl">
              <div className="aspect-video bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl flex items-center justify-center">
                <Play className="w-16 h-16 text-accent/50" />
              </div>
              <p className="text-center text-muted-foreground mt-4">Sample generated content preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container py-20 md:py-32">
        <div className="text-center mb-16">
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="section-subtitle">The most affordable AI generation platform on the market</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Free Plan */}
          <Card className="card-elegant flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-2">Free Trial</h3>
              <p className="text-muted-foreground">Get started with limited features</p>
            </div>

            <div className="mb-6">
              <div className="text-4xl font-bold text-foreground">Free</div>
              <p className="text-muted-foreground text-sm">Forever free</p>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground">5 generations/month</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground">Basic models</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground">1-hour storage</span>
              </li>
            </ul>

            <Button variant="outline" className="w-full">
              Start Free
            </Button>
          </Card>

          {/* Professional Plan - Featured */}
          <Card className="card-elegant flex flex-col border-2 border-accent relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="badge-success">Most Popular</span>
            </div>

            <div className="mb-6 pt-4">
              <h3 className="text-2xl font-bold text-foreground mb-2">Professional</h3>
              <p className="text-muted-foreground">Perfect for creators</p>
            </div>

            <div className="mb-6">
              <div className="text-4xl font-bold text-foreground">
                1,000 <span className="text-lg text-muted-foreground">PKR</span>
              </div>
              <p className="text-muted-foreground text-sm">Per month, billed monthly</p>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground font-semibold">Unlimited generations</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground">All AI models</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground">Priority support</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground">Advanced features</span>
              </li>
            </ul>

            <Button onClick={handleGetStarted} className="w-full btn-primary">
              Get Started
            </Button>
          </Card>

          {/* Enterprise Plan */}
          <Card className="card-elegant flex flex-col">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-2">Enterprise</h3>
              <p className="text-muted-foreground">For large-scale operations</p>
            </div>

            <div className="mb-6">
              <div className="text-4xl font-bold text-foreground">Custom</div>
              <p className="text-muted-foreground text-sm">Contact us for pricing</p>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground">Unlimited everything</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground">Dedicated support</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground">Custom integrations</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground">SLA guarantee</span>
              </li>
            </ul>

            <Button variant="outline" className="w-full">
              Contact Sales
            </Button>
          </Card>
        </div>

        <div className="mt-16 bg-accent/5 border border-accent/20 rounded-2xl p-8 text-center">
          <p className="text-lg text-foreground mb-4">
            <span className="font-bold">💰 Save 40% compared to competitors</span>
          </p>
          <p className="text-muted-foreground">
            Other platforms charge 1500+ PKR per month. We offer unlimited generation at just 1000 PKR.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="features" className="container py-20 md:py-32">
        <div className="text-center mb-16">
          <h2 className="section-title">Gallery of Generated Content</h2>
          <p className="section-subtitle">See what our users have created</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl bg-card border border-border aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-12 h-12 text-accent/50 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Sample {i}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <Play className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="container py-20 md:py-32">
        <div className="text-center mb-16">
          <h2 className="section-title">What Our Users Say</h2>
          <p className="section-subtitle">Join thousands of creators using ComfyUI</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Creator Profile */}
          <Card className="card-elegant md:col-span-2 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gradient-to-br from-accent to-accent/50 rounded-full flex items-center justify-center">
                <div className="text-5xl">👨‍🎨</div>
              </div>
            </div>

            <div className="flex-grow">
              <p className="text-lg text-foreground mb-4 italic">
                "ComfyUI has transformed my creative workflow. The affordability combined with the quality of output is unmatched. I can now generate unlimited content for my projects without breaking the bank."
              </p>
              <div>
                <p className="font-bold text-foreground">Ahmed Hassan</p>
                <p className="text-muted-foreground">Content Creator & Director</p>
              </div>
            </div>
          </Card>

          {/* Testimonial Cards */}
          <Card className="card-elegant">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">
                  ★
                </span>
              ))}
            </div>
            <p className="text-foreground mb-4">
              "The best AI generation tool I've used. Fast, reliable, and incredibly affordable."
            </p>
            <p className="font-semibold text-foreground">Fatima Khan</p>
            <p className="text-sm text-muted-foreground">Video Producer</p>
          </Card>

          <Card className="card-elegant">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">
                  ★
                </span>
              ))}
            </div>
            <p className="text-foreground mb-4">
              "Switched from expensive competitors. The quality is the same, but I'm saving 50% on costs."
            </p>
            <p className="font-semibold text-foreground">Ali Raza</p>
            <p className="text-sm text-muted-foreground">Marketing Manager</p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20 md:py-32">
        <div className="bg-gradient-to-r from-accent to-accent/80 rounded-3xl p-12 md:p-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-accent-foreground mb-6">
            Ready to Create Amazing Content?
          </h2>
          <p className="text-lg text-accent-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of creators generating unlimited videos and images at the most affordable price.
          </p>
          <Button onClick={handleGetStarted} className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 px-8 py-4 text-lg">
            Start Your Free Trial Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-accent-foreground" />
                </div>
                <span className="font-bold text-foreground">ComfyUI</span>
              </div>
              <p className="text-sm text-muted-foreground">Affordable AI generation for everyone.</p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 ComfyUI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
