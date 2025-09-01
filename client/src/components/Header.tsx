import { Crown, HelpCircle, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";

interface HeaderProps {
  onShowHelp: () => void;
}

export function Header({ onShowHelp }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground">
              <Crown className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">N-Queens Visualizer</h1>
              <p className="text-sm text-muted-foreground">Interactive Algorithm Visualization</p>
            </div>
          </div>

          {/* Header Controls */}
          <div className="flex items-center space-x-4">
            {/* Help Button */}
            <Button
              variant="secondary"
              size="icon"
              onClick={onShowHelp}
              data-testid="button-help"
              className="rounded-lg"
            >
              <HelpCircle className="h-5 w-5" />
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="secondary"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
              className="rounded-lg"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
