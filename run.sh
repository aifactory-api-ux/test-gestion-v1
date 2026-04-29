#!/bin/bash
set -e

echo "=== Test Gestion Startup Script ==="

command -v docker >/dev/null 2>&1 || { echo "Docker is required but not installed. Aborting." >&2; exit 1; }
command -v docker-compose >/dev/null 2>&1 || { echo "docker-compose is required but not installed. Aborting." >&2; exit 1; }

echo "Building and starting all services..."
docker-compose up --build -d

echo "Waiting for services to be healthy..."
sleep 10

echo ""
echo "=== Services Status ==="
docker-compose ps

echo ""
echo "=== Access Points ==="
echo "Application: http://localhost"
echo "Auth Service: http://localhost:8001"
echo "Project Service: http://localhost:8002"
echo ""
echo "Default test user: admin@testgestion.com (any password with 6+ chars)"

echo ""
echo "Run 'docker-compose down' to stop all services."