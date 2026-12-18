
#!/bin/bash

cd "$(dirname "$0")"
set -e

PORT=8001

echo "Starting TRACKPATH..."

python3 -m http.server "$PORT" --bind 127.0.0.1
