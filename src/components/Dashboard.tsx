import { useState } from "react";
import { GenerationForm } from "./GenerationForm";
import { PreviewPanel } from "./PreviewPanel";
import { toast } from "sonner";

export const Dashboard = () => {
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async (prompt: string) => {
    setIsGenerating(true);
    toast.success("Starting generation...");

    // Simulate AI generation
    setTimeout(() => {
      setGeneratedContent(prompt);
      setIsGenerating(false);
      toast.success("Website generated successfully!");
    }, 3000);
  };

  return (
    <section id="dashboard" className="min-h-screen px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Create Your Website</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Describe your vision and let AI bring it to life
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6 animate-fade-in delay-200">
            <div className="glass-card p-8 rounded-2xl">
              <GenerationForm onGenerate={handleGenerate} isGenerating={isGenerating} />
            </div>

            <div className="glass-card p-6 rounded-2xl animate-fade-in delay-300">
              <h3 className="text-lg font-semibold mb-4">Recent Projects</h3>
              <div className="space-y-3">
                {["Portfolio Website", "E-commerce Store", "Landing Page"].map((project, i) => (
                  <div 
                    key={i} 
                    className="p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all cursor-pointer group"
                  >
                    <p className="font-medium group-hover:gradient-text transition-all">
                      {project}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Generated {i + 1} days ago
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="animate-fade-in delay-400">
            <PreviewPanel generatedContent={generatedContent} />
          </div>
        </div>
      </div>
    </section>
  );
};
