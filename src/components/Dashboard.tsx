import { GenerationForm } from "./GenerationForm";
import { PreviewPanel } from "./PreviewPanel";
import { toast } from "sonner";

interface DashboardProps {
  html: string | null;
  title: string;
  isGenerating: boolean;
  onGenerate: (prompt: string) => void;
}

export const Dashboard = ({ html, title, isGenerating, onGenerate }: DashboardProps) => {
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
              <GenerationForm onGenerate={onGenerate} isGenerating={isGenerating} />
            </div>
          </div>

          <div className="animate-fade-in delay-400">
            <PreviewPanel html={html} title={title} />
          </div>
        </div>
      </div>
    </section>
  );
};
