import { Code, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PreviewPanelProps {
  generatedContent: string | null;
}

export const PreviewPanel = ({ generatedContent }: PreviewPanelProps) => {
  if (!generatedContent) {
    return (
      <div className="glass-card rounded-2xl p-12 flex items-center justify-center min-h-[500px]">
        <div className="text-center">
          <Code className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground text-lg">
            Your generated website will appear here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Preview</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="glass-card">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm" className="glass-card">
            <ExternalLink className="w-4 h-4 mr-2" />
            Open
          </Button>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden animate-fade-in">
        <div className="bg-muted/50 p-3 border-b border-border/50 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <span className="text-xs text-muted-foreground ml-2">preview.html</span>
        </div>

        <div className="p-8 min-h-[500px] bg-card/30">
          <div className="space-y-6 animate-fade-in delay-200">
            <div className="h-12 bg-gradient-primary rounded-lg animate-pulse" />
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-video bg-muted/50 rounded-lg animate-pulse" />
              ))}
            </div>
            <div className="space-y-3">
              <div className="h-4 bg-muted/50 rounded w-3/4 animate-pulse" />
              <div className="h-4 bg-muted/50 rounded w-full animate-pulse" />
              <div className="h-4 bg-muted/50 rounded w-2/3 animate-pulse" />
            </div>
            <div className="flex gap-4">
              <div className="h-10 bg-primary/30 rounded flex-1 animate-pulse" />
              <div className="h-10 bg-muted/50 rounded flex-1 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 rounded-xl">
        <h4 className="font-semibold mb-2">Generation Details</h4>
        <p className="text-sm text-muted-foreground">
          {generatedContent}
        </p>
      </div>
    </div>
  );
};
