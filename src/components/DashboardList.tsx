import { Eye, Download, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface GeneratedSite {
  id: string;
  title: string;
  prompt: string;
  html: string;
  createdAt: string;
  thumbnail: string;
}

interface DashboardListProps {
  sites: GeneratedSite[];
  onPreview: (site: GeneratedSite) => void;
  onDelete: (id: string) => void;
  onNewSite: () => void;
}

export const DashboardList = ({ sites, onPreview, onDelete, onNewSite }: DashboardListProps) => {
  const downloadSite = (site: GeneratedSite) => {
    const blob = new Blob([site.html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${site.title.toLowerCase().replace(/\s+/g, "-")}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Website downloaded!");
  };

  return (
    <section className="min-h-screen px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12 animate-fade-in">
          <div>
            <h2 className="text-4xl font-bold mb-2">
              <span className="gradient-text">Your Websites</span>
            </h2>
            <p className="text-muted-foreground">
              Manage your generated websites
            </p>
          </div>
          <Button
            size="lg"
            onClick={onNewSite}
            className="bg-gradient-primary hover:opacity-90 transition-all hover:scale-105"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Website
          </Button>
        </div>

        {sites.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center animate-fade-in">
            <p className="text-muted-foreground text-lg mb-6">
              No websites generated yet. Start creating your first one!
            </p>
            <Button
              size="lg"
              onClick={onNewSite}
              className="bg-gradient-primary hover:opacity-90 transition-all hover:scale-105"
            >
              <Plus className="w-5 h-5 mr-2" />
              Generate Website
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in delay-200">
            {sites.map((site) => (
              <div
                key={site.id}
                className="glass-card rounded-xl overflow-hidden hover:scale-105 transition-all group"
              >
                <div
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${site.thumbnail})` }}
                />
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:gradient-text transition-all">
                    {site.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-1 line-clamp-2">
                    {site.prompt}
                  </p>
                  <p className="text-xs text-muted-foreground mb-4">
                    Created {new Date(site.createdAt).toLocaleDateString()}
                  </p>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onPreview(site)}
                      className="flex-1 glass-card"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => downloadSite(site)}
                      className="glass-card"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDelete(site.id)}
                      className="glass-card hover:bg-destructive/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
