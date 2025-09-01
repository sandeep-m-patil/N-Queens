import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" data-testid="modal-help">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold">The N-Queens Problem</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-muted-foreground">
          <p>
            The N-Queens problem is a classic puzzle in computer science and mathematics. 
            The challenge is to place N chess queens on an N×N chessboard so that no two queens attack each other.
          </p>

          <div>
            <h3 className="text-lg font-medium text-foreground mt-6 mb-3">Rules</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>No two queens can be in the same row</li>
              <li>No two queens can be in the same column</li>
              <li>No two queens can be on the same diagonal</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-medium text-foreground mt-6 mb-3">Algorithms</h3>
            <div className="space-y-3">
              <div>
                <strong className="text-foreground">Backtracking:</strong> 
                Systematically tries all possibilities, backing up when a dead end is reached.
              </div>
              <div>
                <strong className="text-foreground">Randomized:</strong> 
                Uses random placement with conflict resolution for faster solutions.
              </div>
              <div>
                <strong className="text-foreground">Step-by-Step:</strong> 
                Shows each individual placement and removal for educational purposes.
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-foreground mt-6 mb-3">How to Use</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Adjust the board size using the slider (4-12 queens)</li>
              <li>Choose an algorithm mode from the dropdown</li>
              <li>Control animation speed with the speed slider</li>
              <li>Click "Start Visualization" to begin</li>
              <li>Click on board cells to manually place queens</li>
            </ul>
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <Button onClick={onClose} data-testid="button-close-help">
            Got it!
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
