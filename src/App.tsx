import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { DiscoverSection } from "./components/DiscoverSection";
import { CreateEventSection } from "./components/CreateEventSection";
import { DashboardSection } from "./components/DashboardSection";
import { MyEventsSection } from "./components/MyEventsSection";
import { TeamsSection } from "./components/TeamsSection";
import { AIPersonalizationSection } from "./components/AIPersonalizationSection";
import { ImmersiveExperienceSection } from "./components/ImmersiveExperienceSection";
import { BusinessDashboardSection } from "./components/BusinessDashboardSection";
import { SustainabilitySection } from "./components/SustainabilitySection";
import { TechInnovationSection } from "./components/TechInnovationSection";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [currentView, setCurrentView] = useState("discover");
  const [isDark, setIsDark] = useState(false);

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && systemDark)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const handleThemeToggle = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "discover":
        return <DiscoverSection onViewChange={setCurrentView} />;
      case "create":
        return <CreateEventSection />;
      case "dashboard":
        return <DashboardSection />;
      case "my-events":
        return <MyEventsSection />;
      case "teams":
        return <TeamsSection />;
      case "ai-hub":
        return <AIPersonalizationSection />;
      case "immersive":
        return <ImmersiveExperienceSection />;
      case "business":
        return <BusinessDashboardSection />;
      case "sustainability":
        return <SustainabilitySection />;
      case "tech":
        return <TechInnovationSection />;
      default:
        return <DiscoverSection onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        currentView={currentView} 
        onViewChange={setCurrentView}
        isDark={isDark}
        onThemeToggle={handleThemeToggle}
      />
      
      <main className="container mx-auto px-4 py-8">
        {renderCurrentView()}
      </main>
      
      <Toaster />
      
      {/* Footer */}
      <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  EventHub
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Next-generation event management platform for the modern world.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Create Events</a></li>
                <li><a href="#" className="hover:text-foreground">Discover Events</a></li>
                <li><a href="#" className="hover:text-foreground">Team Building</a></li>
                <li><a href="#" className="hover:text-foreground">Analytics</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground">API Reference</a></li>
                <li><a href="#" className="hover:text-foreground">Support</a></li>
                <li><a href="#" className="hover:text-foreground">Community</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Careers</a></li>
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © 2025 EventHub. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-sm text-muted-foreground">
                Built with ❤️ for the developer community
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}