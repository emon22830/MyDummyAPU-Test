import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";

interface NavbarProps {
  className?: string;
}

export default function Navbar({ className = "" }: NavbarProps) {
  const [location] = useLocation();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setIsDark(savedTheme === "dark");
    document.documentElement.classList.add("dark");
    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark";
    setIsDark(!isDark);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm ${className}`}>
      <div className="w-10.5/12 mx-auto flex items-center justify-between py-3 px-4">
        <Link href="/" className="text-lg sm:text-xl font-bold text-primary" data-testid="link-home">
          MyDummyAPI
        </Link>
        
        <div className="flex items-center gap-2 sm:gap-8">
          <div className="flex items-center gap-3 sm:gap-6">
            <Link 
              href="/" 
              className={`text-sm sm:text-base hover:text-primary transition-colors ${
                location === "/" ? "text-primary" : "text-muted-foreground"
              }`}
              data-testid="link-home-nav"
            >
              Home
            </Link>
            <Link 
              href="/support" 
              className={`text-sm sm:text-base hover:text-primary transition-colors ${
                location === "/support" ? "text-primary" : "text-muted-foreground"
              }`}
              data-testid="link-support"
            >
              Support Us
            </Link>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
            className="h-8 w-8 sm:h-10 sm:w-10"
          >
            {isDark ? <Sun className="h-3 w-3 sm:h-4 sm:w-4" /> : <Moon className="h-3 w-3 sm:h-4 sm:w-4" />}
          </Button>
        </div>
      </div>
    </nav>
  );
}