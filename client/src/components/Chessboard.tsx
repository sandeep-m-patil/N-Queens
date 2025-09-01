import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Queen } from "@/hooks/useNQueens";
import { Card, CardContent } from "@/components/ui/card";

interface ChessboardProps {
  boardSize: number;
  queens: Queen[];
  highlightedCells: { row: number; col: number; type: 'highlight' | 'error' }[];
  onCellClick: (row: number, col: number) => void;
  progress: number;
}

interface ChessCellProps {
  row: number;
  col: number;
  boardSize: number;
  hasQueen: boolean;
  isHighlighted: boolean;
  highlightType: 'highlight' | 'error' | null;
  onClick: () => void;
  queen?: Queen;
}

function ChessCell({ 
  row, 
  col, 
  hasQueen, 
  isHighlighted, 
  highlightType, 
  onClick, 
  queen 
}: ChessCellProps) {
  const isLight = (row + col) % 2 === 0;
  
  const cellClass = cn(
    "relative flex items-center justify-center transition-all duration-300 hover:shadow-lg cursor-pointer rounded-sm w-full aspect-square min-h-8 min-w-8",
    {
      "chess-light": isLight && !isHighlighted,
      "chess-dark": !isLight && !isHighlighted,
      "chess-highlight": isHighlighted && highlightType === 'highlight',
      "chess-error": isHighlighted && highlightType === 'error',
    }
  );

  return (
    <div
      className={cellClass}
      onClick={onClick}
      data-testid={`cell-${row}-${col}`}
    >
      <AnimatePresence>
        {hasQueen && queen && (
          <motion.div
            key={queen.id}
            className="queen-piece"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              ...(highlightType === 'error' && {
                x: [-5, 5, -5, 5, 0],
                transition: { duration: 0.5 }
              })
            }}
            exit={{ 
              scale: 0, 
              opacity: 0,
              transition: { duration: 0.3 }
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
            }}
            data-testid={`queen-${row}-${col}`}
          >
            ♛
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Chessboard({ 
  boardSize, 
  queens, 
  highlightedCells, 
  onCellClick, 
  progress 
}: ChessboardProps) {
  const getQueenAt = (row: number, col: number): Queen | undefined => {
    return queens.find(q => q.row === row && q.col === col);
  };

  const getCellHighlight = (row: number, col: number) => {
    const highlight = highlightedCells.find(h => h.row === row && h.col === col);
    return {
      isHighlighted: !!highlight,
      type: highlight?.type || null,
    };
  };

  return (
    <section className="flex flex-col items-center justify-center">
      <div className="bg-card border border-border rounded-2xl p-6 shadow-lg w-full max-w-lg">
        <div className="aspect-square w-full">
          <motion.div
            className="grid gap-1 w-full h-full p-4 bg-muted rounded-xl"
            style={{
              gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
              gridTemplateRows: `repeat(${boardSize}, 1fr)`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            data-testid="chessboard"
          >
            {Array.from({ length: boardSize * boardSize }).map((_, index) => {
              const row = Math.floor(index / boardSize);
              const col = index % boardSize;
              const queen = getQueenAt(row, col);
              const { isHighlighted, type } = getCellHighlight(row, col);

              return (
                <motion.div
                  key={`${row}-${col}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    delay: index * 0.02,
                    duration: 0.3,
                    ease: "easeOut"
                  }}
                >
                  <ChessCell
                    row={row}
                    col={col}
                    boardSize={boardSize}
                    hasQueen={!!queen}
                    isHighlighted={isHighlighted}
                    highlightType={type}
                    onClick={() => onCellClick(row, col)}
                    queen={queen}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="w-full max-w-lg mt-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>Progress</span>
              <span data-testid="text-progress-percent">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div
                className="bg-primary h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
                data-testid="progress-bar"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
