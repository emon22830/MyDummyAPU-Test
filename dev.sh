#!/bin/bash

# Start both client and server in development mode
echo "Starting MyDummyAPI development servers..."

# Kill any existing processes on ports 5000 and 3000
pkill -f "tsx index.ts" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true

# Start server in background
echo "Starting server..."
cd server && npm run dev &
SERVER_PID=$!

# Wait a bit for server to start
sleep 2

# Start client in background  
echo "Starting client..."
npx vite --config vite.config.mts &
CLIENT_PID=$!

echo "Development servers started!"
echo "Server PID: $SERVER_PID"
echo "Client PID: $CLIENT_PID"
echo "Press Ctrl+C to stop both servers"

# Function to cleanup on exit
cleanup() {
    echo "Stopping servers..."
    kill $SERVER_PID 2>/dev/null || true
    kill $CLIENT_PID 2>/dev/null || true
    pkill -f "tsx index.ts" 2>/dev/null || true
    pkill -f "vite" 2>/dev/null || true
    exit 0
}

# Setup trap for cleanup
trap cleanup SIGINT SIGTERM

# Wait for both processes
wait $SERVER_PID $CLIENT_PID