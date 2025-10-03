import { Button } from "@/components/ui/button";
import { Wand2, LayoutGrid } from "lucide-react";

interface TabNavigationProps {
  activeTab: "generator" | "dashboard";
  setActiveTab: (tab: "generator" | "dashboard") => void;
}

export const TabNavigation = ({ activeTab, setActiveTab }: TabNavigationProps) => {
  return (
    <div className="flex gap-2 p-1 glass-card rounded-xl w-fit">
      <Button
        variant={activeTab === "generator" ? "default" : "ghost"}
        onClick={() => setActiveTab("generator")}
        className={activeTab === "generator" ? "bg-gradient-primary" : ""}
      >
        <Wand2 className="w-4 h-4 mr-2" />
        Generator
      </Button>
      <Button
        variant={activeTab === "dashboard" ? "default" : "ghost"}
        onClick={() => setActiveTab("dashboard")}
        className={activeTab === "dashboard" ? "bg-gradient-primary" : ""}
      >
        <LayoutGrid className="w-4 h-4 mr-2" />
        Dashboard
      </Button>
    </div>
  );
};
