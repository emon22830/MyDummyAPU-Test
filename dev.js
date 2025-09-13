#!/usr/bin/env node

import { spawn } from 'child_process';
import path from 'path';

console.log('Starting MyDummyAPI development servers...');

// Function to create a child process
function createProcess(command, args, options = {}) {
  const child = spawn(command, args, {
    stdio: 'pipe',
    shell: true,
    ...options
  });

  child.stdout.on('data', (data) => {
    process.stdout.write(`[${options.name || 'process'}] ${data}`);
  });

  child.stderr.on('data', (data) => {
    process.stderr.write(`[${options.name || 'process'}] ${data}`);
  });

  return child;
}

// Start server
console.log('Starting server...');
const serverProcess = createProcess('npm', ['run', 'dev'], {
  cwd: path.resolve(process.cwd(), 'server'),
  name: 'server'
});

// Wait a bit for server to start
setTimeout(() => {
  console.log('Starting client...');
  const clientProcess = createProcess('npx', ['vite', '--config', 'vite.config.mts', '--port', '5000'], {
    cwd: process.cwd(),
    name: 'client'
  });

  // Handle cleanup on exit
  process.on('SIGINT', () => {
    console.log('\nShutting down...');
    serverProcess.kill();
    clientProcess.kill();
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\nShutting down...');
    serverProcess.kill();
    clientProcess.kill();
    process.exit(0);
  });
}, 2000);