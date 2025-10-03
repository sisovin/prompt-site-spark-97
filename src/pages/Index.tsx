import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TabNavigation } from "@/components/TabNavigation";
import { Dashboard } from "@/components/Dashboard";
import { DashboardList } from "@/components/DashboardList";
import { PreviewModal } from "@/components/PreviewModal";
import { generateWebsiteHTML } from "@/utils/generateWebsite";
import { toast } from "sonner";

interface GeneratedSite {
  id: string;
  title: string;
  prompt: string;
  html: string;
  createdAt: string;
  thumbnail: string;
}

const SAMPLE_SITES: GeneratedSite[] = [
  {
    id: "1",
    title: "Photographer Portfolio",
    prompt: "Create a portfolio website for a professional photographer",
    html: generateWebsiteHTML("Create a portfolio website for a professional photographer"),
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    thumbnail: "data:image/svg+xml,%3Csvg width='400' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='grad1' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%238B5CF6;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%233B82F6;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad1)' /%3E%3C/svg%3E"
  },
  {
    id: "2",
    title: "Tech Startup Landing",
    prompt: "Modern landing page for a tech startup",
    html: generateWebsiteHTML("Modern landing page for a tech startup"),
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    thumbnail: "data:image/svg+xml,%3Csvg width='400' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='grad2' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23EC4899;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%238B5CF6;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad2)' /%3E%3C/svg%3E"
  }
];

const Index = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<"generator" | "dashboard">("generator");
  const [sites, setSites] = useState<GeneratedSite[]>(SAMPLE_SITES);
  const [currentHtml, setCurrentHtml] = useState<string | null>(null);
  const [currentTitle, setCurrentTitle] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewSite, setPreviewSite] = useState<GeneratedSite | null>(null);

  useEffect(() => {
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const handleGenerate = async (prompt: string) => {
    setIsGenerating(true);
    toast.success("Starting generation...");

    setTimeout(() => {
      const html = generateWebsiteHTML(prompt);
      const title = prompt.slice(0, 50);
      const newSite: GeneratedSite = {
        id: Date.now().toString(),
        title,
        prompt,
        html,
        createdAt: new Date().toISOString(),
        thumbnail: `data:image/svg+xml,%3Csvg width='400' height='300' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='grad${Date.now()}' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%238B5CF6;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%233B82F6;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad${Date.now()})' /%3E%3C/svg%3E`
      };
      
      setSites([newSite, ...sites]);
      setCurrentHtml(html);
      setCurrentTitle(title);
      setIsGenerating(false);
      toast.success("Website generated successfully!");
    }, 2000);
  };

  const handleDelete = (id: string) => {
    setSites(sites.filter(site => site.id !== id));
    toast.success("Website deleted");
  };

  const handleNewSite = () => {
    setActiveTab("generator");
    setCurrentHtml(null);
    setCurrentTitle("");
  };

  return (
    <div className="min-h-screen">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      <div className="pt-20">
        {activeTab === "generator" && <Hero />}
        
        <div className="flex justify-center py-12">
          <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {activeTab === "generator" ? (
          <Dashboard
            html={currentHtml}
            title={currentTitle}
            isGenerating={isGenerating}
            onGenerate={handleGenerate}
          />
        ) : (
          <DashboardList
            sites={sites}
            onPreview={setPreviewSite}
            onDelete={handleDelete}
            onNewSite={handleNewSite}
          />
        )}
      </div>

      <PreviewModal
        isOpen={previewSite !== null}
        onClose={() => setPreviewSite(null)}
        html={previewSite?.html || ""}
        title={previewSite?.title || ""}
      />
    </div>
  );
};

export default Index;
