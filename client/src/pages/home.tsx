import { useState } from "react";
import { Header } from "@/components/Header";
import { ControlPanel } from "@/components/ControlPanel";
import { Chessboard } from "@/components/Chessboard";
import { StatsPanel } from "@/components/StatsPanel";
import { HelpModal } from "@/components/HelpModal";
import { useNQueens } from "@/hooks/useNQueens";

export default function Home() {
  const [showHelp, setShowHelp] = useState(false);
  const nQueens = useNQueens();

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Header onShowHelp={() => setShowHelp(true)} />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
          {/* Control Panel */}
          <aside className="lg:col-span-3">
            <ControlPanel
              boardSize={nQueens.boardSize}
              setBoardSize={nQueens.setBoardSize}
              algorithmMode={nQueens.algorithmMode}
              setAlgorithmMode={nQueens.setAlgorithmMode}
              animationSpeed={nQueens.animationSpeed}
              setAnimationSpeed={nQueens.setAnimationSpeed}
              status={nQueens.status}
              startVisualization={nQueens.startVisualization}
              togglePause={nQueens.togglePause}
              resetBoard={nQueens.resetBoard}
            />
          </aside>

          {/* Chessboard */}
          <div className="lg:col-span-6">
            <Chessboard
              boardSize={nQueens.boardSize}
              queens={nQueens.queens}
              highlightedCells={nQueens.highlightedCells}
              onCellClick={nQueens.toggleQueenAt}
              progress={nQueens.progress}
            />
            
            {/* Solution Navigation */}
            {nQueens.allSolutions && Array.isArray(nQueens.allSolutions) && nQueens.allSolutions.length > 1 && (
              <div className="mt-4 bg-card border border-border rounded-2xl p-4 shadow-lg w-full max-w-lg mx-auto">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-foreground">Solutions</h3>
                  <span className="text-sm text-muted-foreground">
                    {nQueens.currentSolutionIndex + 1} of {nQueens.allSolutions?.length || 0}
                  </span>
                </div>
                
                <div className="flex items-center justify-center space-x-3 mt-3">
                  <button
                    onClick={nQueens.previousSolution}
                    className="px-3 py-1 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                    data-testid="button-previous-solution"
                  >
                    ← Previous
                  </button>
                  
                  <span className="text-sm font-medium min-w-16 text-center">
                    Solution {nQueens.currentSolutionIndex + 1}
                  </span>
                  
                  <button
                    onClick={nQueens.nextSolution}
                    className="px-3 py-1 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
                    data-testid="button-next-solution"
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Stats Panel */}
          <div className="lg:col-span-3">
            <StatsPanel
              algorithmMode={nQueens.algorithmMode}
              status={nQueens.status}
              currentStep={nQueens.currentStep}
              solutionsFound={nQueens.solutionsFound}
              timeElapsed={nQueens.timeElapsed}
              totalAttempts={nQueens.totalAttempts}
              currentSolutionIndex={nQueens.currentSolutionIndex}
              totalSolutions={Array.isArray(nQueens.allSolutions) ? nQueens.allSolutions.length : 0}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Built with</span>
              <div className="flex items-center space-x-2">
                <span className="text-blue-500">⚛️</span>
                <span>React</span>
              </div>
              <span>+</span>
              <div className="flex items-center space-x-2">
                <span className="text-cyan-500">🎨</span>
                <span>Tailwind</span>
              </div>
              <span>+</span>
              <div className="flex items-center space-x-2">
                <span className="text-purple-500">✨</span>
                <span>Framer Motion</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>© 2024 N-Queens Visualizer</span>
              <button 
                onClick={() => setShowHelp(true)}
                className="hover:text-foreground transition-colors"
                data-testid="link-learn-more"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </footer>

      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  );
}
