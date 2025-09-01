import { useState, useCallback, useRef, useEffect } from "react";

export type AlgorithmMode = "backtracking" | "randomized" | "step-by-step";
export type AlgorithmStatus = "idle" | "running" | "paused" | "completed" | "failed";

export interface Queen {
  row: number;
  col: number;
  id: string;
}

export interface NQueensState {
  boardSize: number;
  queens: Queen[];
  currentStep: number;
  solutionsFound: number;
  totalAttempts: number;
  timeElapsed: number;
  algorithmMode: AlgorithmMode;
  status: AlgorithmStatus;
  animationSpeed: number;
  highlightedCells: { row: number; col: number; type: 'highlight' | 'error' }[];
  progress: number;
  allSolutions: Queen[][];
  currentSolutionIndex: number;
}

export function useNQueens() {
  const [state, setState] = useState<NQueensState>({
    boardSize: 8,
    queens: [],
    currentStep: 0,
    solutionsFound: 0,
    totalAttempts: 0,
    timeElapsed: 0,
    algorithmMode: "backtracking",
    status: "idle",
    animationSpeed: 5,
    highlightedCells: [],
    progress: 0,
    allSolutions: [],
    currentSolutionIndex: 0,
  });

  const startTimeRef = useRef<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  // Check if a queen placement is valid
  const isValidPlacement = useCallback((queens: Queen[], row: number, col: number): boolean => {
    for (const queen of queens) {
      // Check row and column conflicts
      if (queen.row === row || queen.col === col) {
        return false;
      }
      // Check diagonal conflicts
      if (Math.abs(queen.row - row) === Math.abs(queen.col - col)) {
        return false;
      }
    }
    return true;
  }, []);

  // Generate unique ID for queens
  const generateQueenId = useCallback(() => {
    return `queen-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  // Backtracking algorithm to find all solutions
  const solveBacktracking = useCallback(async (
    currentQueens: Queen[],
    currentRow: number,
    solutions: Queen[][],
    onStep: (queens: Queen[], highlights: { row: number; col: number; type: 'highlight' | 'error' }[], solutionsCount: number) => Promise<void>
  ): Promise<void> => {
    if (currentRow === state.boardSize) {
      // Solution found - add to solutions array
      const solutionCopy = currentQueens.map(q => ({ ...q, id: generateQueenId() }));
      solutions.push(solutionCopy);
      await onStep(currentQueens, [{ row: currentRow - 1, col: currentQueens[currentRow - 1].col, type: 'highlight' }], solutions.length);
      return;
    }

    for (let col = 0; col < state.boardSize; col++) {
      if (state.status === "paused") {
        return;
      }

      const newQueen: Queen = { row: currentRow, col, id: generateQueenId() };
      
      if (isValidPlacement(currentQueens, currentRow, col)) {
        const newQueens = [...currentQueens, newQueen];
        await onStep(newQueens, [{ row: currentRow, col, type: 'highlight' }], solutions.length);
        
        await solveBacktracking(newQueens, currentRow + 1, solutions, onStep);
        
        // Backtrack - remove queen with animation
        await onStep(currentQueens, [{ row: currentRow, col, type: 'error' }], solutions.length);
      } else {
        // Invalid placement
        await onStep(currentQueens, [{ row: currentRow, col, type: 'error' }], solutions.length);
      }
    }
  }, [state.boardSize, state.status, isValidPlacement, generateQueenId]);

  // Randomized algorithm
  const solveRandomized = useCallback(async (
    onStep: (queens: Queen[], highlights: { row: number; col: number; type: 'highlight' | 'error' }[]) => Promise<void>
  ): Promise<Queen[] | null> => {
    const maxAttempts = 10000;
    let attempts = 0;

    while (attempts < maxAttempts && state.status !== "paused") {
      const queens: Queen[] = [];
      let success = true;

      for (let row = 0; row < state.boardSize; row++) {
        if (state.status !== "running") {
          return null;
        }

        const availableCols = [];
        for (let col = 0; col < state.boardSize; col++) {
          if (isValidPlacement(queens, row, col)) {
            availableCols.push(col);
          }
        }

        if (availableCols.length === 0) {
          success = false;
          break;
        }

        const randomCol = availableCols[Math.floor(Math.random() * availableCols.length)];
        const newQueen: Queen = { row, col: randomCol, id: generateQueenId() };
        queens.push(newQueen);
        
        await onStep(queens, [{ row, col: randomCol, type: 'highlight' }]);
      }

      if (success) {
        return queens;
      }

      attempts++;
      setState(prev => ({ ...prev, totalAttempts: attempts }));
    }

    return null; // No solution found
  }, [state.boardSize, state.status, isValidPlacement, generateQueenId]);

  // Step function with animation delay
  const stepWithDelay = useCallback(async (
    queens: Queen[],
    highlights: { row: number; col: number; type: 'highlight' | 'error' }[],
    solutionsCount: number = 0
  ): Promise<void> => {
    return new Promise((resolve) => {
      setState(prev => ({
        ...prev,
        queens: [...queens],
        highlightedCells: highlights,
        currentStep: prev.currentStep + 1,
        progress: (queens.length / prev.boardSize) * 100,
        solutionsFound: solutionsCount,
      }));

      const delay = 1100 - (state.animationSpeed * 100); // Speed 1-10 maps to 1000ms-100ms
      animationRef.current = setTimeout(resolve, delay);
    });
  }, [state.animationSpeed]);

  // Start visualization
  const startVisualization = useCallback(async () => {
    if (state.status === "running") return;

    setState(prev => ({
      ...prev,
      queens: [],
      currentStep: 0,
      solutionsFound: 0,
      totalAttempts: 0,
      status: "running",
      highlightedCells: [],
      progress: 0,
      allSolutions: [],
      currentSolutionIndex: 0,
    }));

    startTimeRef.current = Date.now();
    
    // Start timer
    intervalRef.current = setInterval(() => {
      if (startTimeRef.current) {
        const elapsed = (Date.now() - startTimeRef.current) / 1000;
        setState(prev => ({ ...prev, timeElapsed: elapsed }));
      }
    }, 100);

    const allSolutions: Queen[][] = [];

    try {
      if (state.algorithmMode === "backtracking" || state.algorithmMode === "step-by-step") {
        await solveBacktracking([], 0, allSolutions, stepWithDelay);
      } else if (state.algorithmMode === "randomized") {
        // For randomized, we'll just find one solution for now
        const solution = await solveRandomized(stepWithDelay);
        if (solution) {
          allSolutions.push(solution);
        }
      }

      if (allSolutions.length > 0 && state.status !== "paused") {
        setState(prev => ({
          ...prev,
          status: "completed",
          solutionsFound: allSolutions.length,
          queens: allSolutions[0] || [],
          highlightedCells: [],
          progress: 100,
          allSolutions: allSolutions,
          currentSolutionIndex: 0,
        }));
      } else if (state.status !== "paused") {
        setState(prev => ({
          ...prev,
          status: "failed",
          highlightedCells: [],
          allSolutions: [],
        }));
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        status: "failed",
        highlightedCells: [],
        allSolutions: [],
      }));
    }

    // Stop timer
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [state.algorithmMode, state.status, solveBacktracking, solveRandomized, stepWithDelay]);

  // Pause/Resume
  const togglePause = useCallback(() => {
    setState(prev => ({
      ...prev,
      status: prev.status === "running" ? "paused" : "running",
    }));

    if (state.status === "paused") {
      startVisualization();
    }
  }, [state.status, startVisualization]);

  // Reset board
  const resetBoard = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (animationRef.current) {
      clearTimeout(animationRef.current);
      animationRef.current = null;
    }

    setState(prev => ({
      ...prev,
      queens: [],
      currentStep: 0,
      solutionsFound: 0,
      totalAttempts: 0,
      timeElapsed: 0,
      status: "idle",
      highlightedCells: [],
      progress: 0,
      allSolutions: [],
      currentSolutionIndex: 0,
    }));

    startTimeRef.current = null;
  }, []);

  // Set board size
  const setBoardSize = useCallback((size: number) => {
    resetBoard();
    setState(prev => ({ ...prev, boardSize: size }));
  }, [resetBoard]);

  // Set algorithm mode
  const setAlgorithmMode = useCallback((mode: AlgorithmMode) => {
    resetBoard();
    setState(prev => ({ ...prev, algorithmMode: mode }));
  }, [resetBoard]);

  // Set animation speed
  const setAnimationSpeed = useCallback((speed: number) => {
    setState(prev => ({ ...prev, animationSpeed: speed }));
  }, []);

  // Manual queen placement
  const toggleQueenAt = useCallback((row: number, col: number) => {
    if (state.status === "running") return;

    setState(prev => {
      const existingQueenIndex = prev.queens.findIndex(q => q.row === row && q.col === col);
      
      if (existingQueenIndex >= 0) {
        // Remove existing queen
        const newQueens = prev.queens.filter((_, index) => index !== existingQueenIndex);
        return { ...prev, queens: newQueens };
      } else {
        // Add new queen if valid
        if (isValidPlacement(prev.queens, row, col)) {
          const newQueen: Queen = { row, col, id: generateQueenId() };
          return { ...prev, queens: [...prev.queens, newQueen] };
        } else {
          // Show error animation
          return {
            ...prev,
            highlightedCells: [{ row, col, type: 'error' }],
          };
        }
      }
    });

    // Clear highlights after a short delay
    setTimeout(() => {
      setState(prev => ({ ...prev, highlightedCells: [] }));
    }, 500);
  }, [state.status, isValidPlacement, generateQueenId]);

  // Navigation between solutions
  const nextSolution = useCallback(() => {
    if (state.allSolutions.length > 1) {
      const nextIndex = (state.currentSolutionIndex + 1) % state.allSolutions.length;
      setState(prev => ({
        ...prev,
        currentSolutionIndex: nextIndex,
        queens: prev.allSolutions[nextIndex] || [],
      }));
    }
  }, [state.allSolutions.length, state.currentSolutionIndex]);

  const previousSolution = useCallback(() => {
    if (state.allSolutions.length > 1) {
      const prevIndex = state.currentSolutionIndex === 0 
        ? state.allSolutions.length - 1 
        : state.currentSolutionIndex - 1;
      setState(prev => ({
        ...prev,
        currentSolutionIndex: prevIndex,
        queens: prev.allSolutions[prevIndex] || [],
      }));
    }
  }, [state.allSolutions.length, state.currentSolutionIndex]);

  const goToSolution = useCallback((index: number) => {
    if (index >= 0 && index < state.allSolutions.length) {
      setState(prev => ({
        ...prev,
        currentSolutionIndex: index,
        queens: prev.allSolutions[index] || [],
      }));
    }
  }, [state.allSolutions.length]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, []);

  return {
    ...state,
    startVisualization,
    togglePause,
    resetBoard,
    setBoardSize,
    setAlgorithmMode,
    setAnimationSpeed,
    toggleQueenAt,
    nextSolution,
    previousSolution,
    goToSolution,
    isValidPlacement: (row: number, col: number) => isValidPlacement(state.queens, row, col),
  };
}
