#!/bin/bash
set -e

echo "🚀 Starting Nuke Sim development environment..."

cd "$(dirname "$0")/../.."

docker compose -f infrastructure/docker/docker-compose.yml up --build
