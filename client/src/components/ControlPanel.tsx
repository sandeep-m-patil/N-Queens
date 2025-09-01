import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Play, Pause, RotateCcw, ChevronDown, Rabbit, Turtle } from "lucide-react";
import { AlgorithmMode, AlgorithmStatus } from "@/hooks/useNQueens";
import { useIsMobile } from "@/hooks/use-mobile";

interface ControlPanelProps {
  boardSize: number;
  setBoardSize: (size: number) => void;
  algorithmMode: AlgorithmMode;
  setAlgorithmMode: (mode: AlgorithmMode) => void;
  animationSpeed: number;
  setAnimationSpeed: (speed: number) => void;
  status: AlgorithmStatus;
  startVisualization: () => void;
  togglePause: () => void;
  resetBoard: () => void;
}

export function ControlPanel({
  boardSize,
  setBoardSize,
  algorithmMode,
  setAlgorithmMode,
  animationSpeed,
  setAnimationSpeed,
  status,
  startVisualization,
  togglePause,
  resetBoard,
}: ControlPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isMobile = useIsMobile();

  const handleBoardSizeChange = (value: number[]) => {
    setBoardSize(value[0]);
  };

  const handleSpeedChange = (value: number[]) => {
    setAnimationSpeed(value[0]);
  };

  const controlsContent = (
    <div className="space-y-6">
      {/* Board Size Control */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Board Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-medium text-muted-foreground">Board Size (N)</Label>
            <div className="flex items-center space-x-3 mt-2">
              <Slider
                value={[boardSize]}
                onValueChange={handleBoardSizeChange}
                min={4}
                max={12}
                step={1}
                className="flex-1"
                data-testid="slider-board-size"
              />
              <span className="text-lg font-semibold w-8 text-center" data-testid="text-board-size">
                {boardSize}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {boardSize} Queens on a {boardSize}×{boardSize} board
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Algorithm Control */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Algorithm</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-medium text-muted-foreground">Mode</Label>
            <Select value={algorithmMode} onValueChange={setAlgorithmMode}>
              <SelectTrigger className="mt-2" data-testid="select-algorithm-mode">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="backtracking">Backtracking</SelectItem>
                <SelectItem value="randomized">Randomized</SelectItem>
                <SelectItem value="step-by-step">Step-by-Step</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm font-medium text-muted-foreground">Animation Speed</Label>
            <div className="flex items-center space-x-3 mt-2">
              <Turtle className="h-4 w-4 text-muted-foreground" />
              <Slider
                value={[animationSpeed]}
                onValueChange={handleSpeedChange}
                min={1}
                max={10}
                step={1}
                className="flex-1"
                data-testid="slider-animation-speed"
              />
              <Rabbit className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Control Buttons */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Controls</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            onClick={startVisualization}
            disabled={status === "running"}
            className="w-full font-medium"
            data-testid="button-start"
          >
            <Play className="h-4 w-4 mr-2" />
            Start Visualization
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="secondary"
              onClick={togglePause}
              disabled={status === "idle" || status === "completed" || status === "failed"}
              data-testid="button-pause"
            >
              <Pause className="h-4 w-4 mr-1" />
              {status === "paused" ? "Resume" : "Pause"}
            </Button>

            <Button
              variant="secondary"
              onClick={resetBoard}
              data-testid="button-reset"
            >
              <RotateCcw className="h-4 w-4 mr-1" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  if (isMobile) {
    return (
      <div className="space-y-4">
        <Button
          variant="outline"
          className="w-full justify-between"
          onClick={() => setIsExpanded(!isExpanded)}
          data-testid="button-mobile-controls-toggle"
        >
          <span className="font-medium">Controls</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        </Button>
        
        {isExpanded && (
          <div className="animate-slide-in">
            {controlsContent}
          </div>
        )}
      </div>
    );
  }

  return controlsContent;
}
