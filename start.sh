#!/bin/bash

echo "🚀 AI Company Creator MVP - Starting services..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Creating from example..."
    cp env.example .env
    echo "📝 Please edit .env file and add your OPENROUTER_API_KEY"
    exit 1
fi

# Check if OPENROUTER_API_KEY is set
if ! grep -q "OPENROUTER_API_KEY=your_openrouter_api_key_here" .env; then
    echo "✅ OPENROUTER_API_KEY seems to be configured"
else
    echo "❌ Please configure OPENROUTER_API_KEY in .env file"
    exit 1
fi

# Stop any existing services
echo "🛑 Stopping existing services..."
docker compose down

# Start services
echo "🐳 Starting Docker services..."
docker compose up --build -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 10

# Check service health
echo "🔍 Checking service health..."

# Check PostgreSQL
if docker compose exec -T postgres pg_isready -U aicompany_user > /dev/null 2>&1; then
    echo "✅ PostgreSQL is ready"
else
    echo "❌ PostgreSQL is not ready"
fi

# Check Python Service
if curl -s http://localhost:8000/health > /dev/null; then
    echo "✅ Python Service is ready"
else
    echo "❌ Python Service is not ready"
fi

# Check Backend
if curl -s http://localhost:3800 > /dev/null; then
    echo "✅ Backend is ready"
else
    echo "⚠️  Backend is starting... (this may take a moment)"
fi

# Check Frontend
if curl -s http://localhost:4800 > /dev/null; then
    echo "✅ Frontend is ready"
else
    echo "⚠️  Frontend is starting... (this may take a moment)"
fi

echo ""
echo "🎉 Services started successfully!"
echo ""
echo "📍 Access points:"
echo "   Frontend:       http://localhost:4800"
echo "   Backend API:    http://localhost:3800"
echo "   Python Service: http://localhost:8000/docs"
echo "   PostgreSQL:     localhost:5432"
echo ""
echo "👤 Default admin credentials:"
echo "   Email:    admin@aicompany.com"
echo "   Password: Admin123!"
echo ""
echo "📋 Useful commands:"
echo "   docker compose logs -f          # View all logs"
echo "   docker compose logs -f backend  # View backend logs"
echo "   docker compose down             # Stop all services"
echo ""



