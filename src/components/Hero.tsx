import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  const scrollToDashboard = () => {
    document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">AI-Powered Website Generation</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in">
          <span className="gradient-text">Build Websites</span>
          <br />
          <span className="text-foreground">In Seconds</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-in delay-200">
          Transform your ideas into stunning, fully-functional websites using the power of AI. 
          Simply describe what you want, and watch it come to life.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in delay-300">
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 bg-gradient-primary hover:opacity-90 transition-all hover:scale-105 hover:shadow-glow"
            onClick={scrollToDashboard}
          >
            Start Creating
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-lg px-8 py-6 glass-card hover:bg-card/80 transition-all hover:scale-105"
          >
            View Examples
          </Button>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 animate-fade-in delay-500">
          {[
            { title: "AI-Powered", desc: "Advanced AI generates pixel-perfect designs" },
            { title: "Fully Customizable", desc: "Edit and refine every detail of your site" },
            { title: "Export Ready", desc: "Download production-ready code instantly" }
          ].map((feature, i) => (
            <div 
              key={i}
              className="glass-card p-6 rounded-2xl hover:scale-105 transition-all cursor-pointer group"
            >
              <h3 className="text-xl font-semibold mb-2 group-hover:gradient-text transition-all">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
