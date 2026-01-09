#!/bin/bash

# Simple script to run the hostel management system

# Check if Python is available
if command -v python3 &> /dev/null; then
    echo "Starting Python HTTP server on port 8000..."
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "Starting Python HTTP server on port 8000..."
    python -m http.server 8000
else
    echo "Error: Python is not installed. Please install Python or open index.html directly in a web browser."
    exit 1
fi
