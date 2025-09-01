#!/usr/bin/env node

// Simple script to run Vite for frontend-only mode
import { spawn } from 'child_process';

console.log('Starting frontend-only N-Queens visualizer...');

const vite = spawn('vite', ['--port', '5000', '--host', '0.0.0.0'], {
  stdio: 'inherit',
  cwd: process.cwd()
});

vite.on('error', (error) => {
  console.error('Failed to start Vite:', error);
  process.exit(1);
});

vite.on('close', (code) => {
  console.log(`Vite process exited with code ${code}`);
  process.exit(code || 0);
});