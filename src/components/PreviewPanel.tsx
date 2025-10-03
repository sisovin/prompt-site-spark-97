import { Code, Download, Copy, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface PreviewPanelProps {
  html: string | null;
  title: string;
}

export const PreviewPanel = ({ html, title }: PreviewPanelProps) => {
  const copyToClipboard = () => {
    if (!html) return;
    navigator.clipboard.writeText(html);
    toast.success("Code copied to clipboard!");
  };

  const downloadSite = () => {
    if (!html) return;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, "-")}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Website downloaded!");
  };

  if (!html) {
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
          <Button variant="outline" size="sm" onClick={copyToClipboard} className="glass-card">
            <Copy className="w-4 h-4 mr-2" />
            Copy Code
          </Button>
          <Button variant="outline" size="sm" onClick={downloadSite} className="glass-card">
            <Download className="w-4 h-4 mr-2" />
            Download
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
          <span className="text-xs text-muted-foreground ml-2">{title}.html</span>
        </div>

        <div className="h-[500px] bg-white">
          <iframe
            srcDoc={html}
            className="w-full h-full"
            title="Website Preview"
            sandbox="allow-same-origin"
          />
        </div>
      </div>
    </div>
  );
};
