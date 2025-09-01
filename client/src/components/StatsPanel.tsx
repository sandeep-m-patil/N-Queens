import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Clock, RotateCcw, Info } from "lucide-react";
import { AlgorithmMode, AlgorithmStatus } from "@/hooks/useNQueens";

interface StatsPanelProps {
  algorithmMode: AlgorithmMode;
  status: AlgorithmStatus;
  currentStep: number;
  solutionsFound: number;
  timeElapsed: number;
  totalAttempts: number;
  currentSolutionIndex?: number;
  totalSolutions?: number;
}

export function StatsPanel({
  algorithmMode,
  status,
  currentStep,
  solutionsFound,
  timeElapsed,
  totalAttempts,
  currentSolutionIndex = 0,
  totalSolutions = 0,
}: StatsPanelProps) {
  const getAlgorithmDescription = (mode: AlgorithmMode) => {
    switch (mode) {
      case "backtracking":
        return "Systematically explores solutions by placing queens and backtracking when conflicts arise.";
      case "randomized":
        return "Uses random placement with conflict resolution for faster solutions.";
      case "step-by-step":
        return "Shows each individual placement and removal for educational purposes.";
      default:
        return "";
    }
  };

  const getStatusText = (status: AlgorithmStatus) => {
    switch (status) {
      case "idle":
        return "Ready";
      case "running":
        return "Running";
      case "paused":
        return "Paused";
      case "completed":
        return "Completed";
      case "failed":
        return "Failed";
      default:
        return "Unknown";
    }
  };

  const getStatusColor = (status: AlgorithmStatus) => {
    switch (status) {
      case "running":
        return "text-primary";
      case "completed":
        return "text-green-500";
      case "failed":
        return "text-destructive";
      case "paused":
        return "text-yellow-500";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <aside className="space-y-6">
      {/* Current Status */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Algorithm</span>
            <span className="text-sm font-medium text-foreground capitalize" data-testid="text-current-algorithm">
              {algorithmMode.replace("-", " ")}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status</span>
            <span className={`text-sm font-medium ${getStatusColor(status)}`} data-testid="text-algorithm-status">
              {getStatusText(status)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Current Step</span>
            <span className="text-sm font-medium text-foreground" data-testid="text-current-step">
              {currentStep.toLocaleString()}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Statistics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-muted-foreground">Solutions Found</span>
              <Trophy className="h-4 w-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground" data-testid="text-solutions-found">
              {solutionsFound}
            </div>
            {totalSolutions > 1 && (
              <div className="text-xs text-muted-foreground mt-1">
                Viewing: {currentSolutionIndex + 1} of {totalSolutions}
              </div>
            )}
          </div>

          <div className="bg-muted rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-muted-foreground">Time Elapsed</span>
              <Clock className="h-4 w-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground" data-testid="text-time-elapsed">
              {timeElapsed.toFixed(2)}s
            </div>
          </div>

          <div className="bg-muted rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-muted-foreground">Attempts</span>
              <RotateCcw className="h-4 w-4 text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground" data-testid="text-total-attempts">
              {totalAttempts}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Algorithm Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Algorithm Info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="bg-muted rounded-lg p-3">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground capitalize">
                {algorithmMode.replace("-", " ")}:
              </strong>{" "}
              {getAlgorithmDescription(algorithmMode)}
            </p>
          </div>
          
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Info className="h-4 w-4 text-primary" />
            <span className="text-xs">Click cells to manually place queens</span>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
