#!/bin/bash
# Start TRACKPATH locally on macOS/Linux.
set -e
cd "$(dirname "$0")"
echo "Starting TRACKPATH at http://localhost:8000"
echo "Press Control+C to stop the local server."
python3 -m http.server 8000
