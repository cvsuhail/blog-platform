#!/bin/bash

# Quick start script for the blog platform
# This script helps you start both backend and frontend servers

echo "🚀 Starting Blog Platform..."
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "❌ Virtual environment not found. Please run setup first."
    exit 1
fi

# Start backend in background
echo "📦 Starting Django backend..."
cd backend
source ../venv/bin/activate
python manage.py runserver > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..
echo "✅ Backend started (PID: $BACKEND_PID)"
echo "   Admin: http://localhost:8000/admin"
echo "   API: http://localhost:8000/api"
echo ""

# Wait a bit for backend to start
sleep 3

# Start frontend
echo "⚛️  Starting Next.js frontend..."
cd frontend
npm run dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..
echo "✅ Frontend started (PID: $FRONTEND_PID)"
echo "   URL: http://localhost:3000"
echo ""

echo "✨ Both servers are running!"
echo ""
echo "To stop servers, run:"
echo "  kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "Or press Ctrl+C and run: pkill -f 'manage.py runserver' && pkill -f 'next dev'"

# Wait for user interrupt
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait

