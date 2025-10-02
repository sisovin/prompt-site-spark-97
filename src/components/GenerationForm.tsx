import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Wand2, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface GenerationFormProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
}

export const GenerationForm = ({ onGenerate, isGenerating }: GenerationFormProps) => {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      toast.error("Please enter a description");
      return;
    }
    onGenerate(prompt);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3">
        <label htmlFor="prompt" className="text-lg font-semibold block">
          Describe Your Website
        </label>
        <Textarea
          id="prompt"
          placeholder="e.g., A modern portfolio website for a photographer with a minimalist design, image gallery, and contact form..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="min-h-[150px] resize-none glass-card text-base"
          disabled={isGenerating}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isGenerating}
        className="w-full bg-gradient-primary hover:opacity-90 transition-all hover:scale-105 hover:shadow-glow"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Wand2 className="w-5 h-5 mr-2" />
            Generate Website
          </>
        )}
      </Button>

      {isGenerating && (
        <div className="glass-card p-4 rounded-xl animate-fade-in">
          <p className="text-sm text-muted-foreground text-center">
            AI is crafting your website... This may take a few moments
          </p>
        </div>
      )}
    </form>
  );
};
