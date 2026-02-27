import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { CheckCircle, MessageCircle, Zap, ArrowLeft } from "lucide-react";

export default function Pricing() {
  const { user } = useAuth();
  const [, navigate] = useLocation();

  const handleWhatsAppClick = () => {
    const phoneNumber = "923001234567";
    const message = "Hi, I'm interested in purchasing a ComfyUI plan.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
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
            <h1 className="text-2xl font-bold text-foreground">Pricing Plans</h1>
            <p className="text-sm text-muted-foreground">
              Choose the perfect plan for your needs
            </p>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The most affordable AI generation platform. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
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
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">5 generations/month</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Basic models</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">1-hour storage</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Community support</span>
              </li>
            </ul>

            <Button variant="outline" className="w-full">
              Current Plan
            </Button>
          </Card>

          {/* Professional Plan - Featured */}
          <Card className="card-elegant flex flex-col border-2 border-accent relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="badge-success">Most Popular</span>
            </div>

            <div className="mb-6 pt-4">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Professional
              </h3>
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
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground font-semibold">
                  Unlimited generations
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">All AI models (LTX2, Flux, etc)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Priority support</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Advanced features</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">No watermarks</span>
              </li>
            </ul>

            <Button onClick={handleWhatsAppClick} className="w-full btn-primary flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp to Buy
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
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Unlimited everything</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Dedicated support</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">Custom integrations</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">SLA guarantee</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground">API access</span>
              </li>
            </ul>

            <Button onClick={handleWhatsAppClick} variant="outline" className="w-full flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Contact Sales
            </Button>
          </Card>
        </div>

        {/* Comparison */}
        <Card className="card-elegant mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8">
            Feature Comparison
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold text-foreground">
                    Feature
                  </th>
                  <th className="text-center py-4 px-4 font-semibold text-foreground">
                    Free
                  </th>
                  <th className="text-center py-4 px-4 font-semibold text-foreground">
                    Professional
                  </th>
                  <th className="text-center py-4 px-4 font-semibold text-foreground">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-4 px-4 text-foreground">Generations/month</td>
                  <td className="text-center py-4 px-4 text-muted-foreground">5</td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-4 text-foreground">Video generation</td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-4 text-foreground">Image generation</td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-4 text-foreground">All AI models</td>
                  <td className="text-center py-4 px-4 text-muted-foreground">Basic</td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-4 px-4 text-foreground">Priority support</td>
                  <td className="text-center py-4 px-4 text-muted-foreground">—</td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-foreground">API access</td>
                  <td className="text-center py-4 px-4 text-muted-foreground">—</td>
                  <td className="text-center py-4 px-4 text-muted-foreground">—</td>
                  <td className="text-center py-4 px-4">
                    <CheckCircle className="w-5 h-5 text-accent mx-auto" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>

        {/* FAQ Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Frequently Asked Questions
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="card-elegant">
              <h4 className="font-semibold text-foreground mb-2">
                Can I upgrade or downgrade anytime?
              </h4>
              <p className="text-muted-foreground text-sm">
                Yes! You can change your plan at any time. Changes take effect immediately.
              </p>
            </Card>

            <Card className="card-elegant">
              <h4 className="font-semibold text-foreground mb-2">
                Do you offer refunds?
              </h4>
              <p className="text-muted-foreground text-sm">
                We offer a 7-day money-back guarantee if you're not satisfied.
              </p>
            </Card>

            <Card className="card-elegant">
              <h4 className="font-semibold text-foreground mb-2">
                What payment methods do you accept?
              </h4>
              <p className="text-muted-foreground text-sm">
                We accept bank transfers, JazzCash, EasyPaisa, and international cards.
              </p>
            </Card>

            <Card className="card-elegant">
              <h4 className="font-semibold text-foreground mb-2">
                Is there a free trial?
              </h4>
              <p className="text-muted-foreground text-sm">
                Yes! The Free plan gives you 5 generations per month to try us out.
              </p>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <Card className="card-elegant bg-gradient-to-r from-accent to-accent/80 text-accent-foreground text-center p-12">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Start Creating?
          </h3>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of creators using ComfyUI for affordable AI generation.
          </p>
          <Button
            onClick={handleWhatsAppClick}
            className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 px-8 py-4 text-lg flex items-center justify-center gap-2 mx-auto"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp Now
          </Button>
        </Card>
      </div>
    </div>
  );
}
