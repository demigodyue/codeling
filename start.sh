#!/bin/sh
# Starts Codeling. Press Ctrl+C to stop it.
cd "$(dirname "$0")" || exit 1
docker info >/dev/null 2>&1 || { echo "Docker isn't installed or isn't running. Get it from https://docs.docker.com/get-docker/"; exit 1; }
echo "Codeling will be at http://localhost:${PORT:-8080}"
exec docker compose up "$@"
