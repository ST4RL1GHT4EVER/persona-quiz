#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Configuration
REPO_URL="https://github.com/ST4RL1GHT4EVER/persona-quiz.git"
PORT=8000
URL="http://localhost:${PORT}/index.html"

echo -e "${BLUE}=== Persona Quiz Deploy & Run ===${NC}\n"

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to find an available port
find_available_port() {
    local port=$PORT
    while lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; do
        port=$((port + 1))
    done
    echo $port
}

# Check if Python is available
if command_exists python3; then
    PYTHON_CMD="python3"
elif command_exists python; then
    PYTHON_CMD="python"
else
    echo -e "${RED}Error: Python is not installed.${NC}"
    echo "Please install Python 3 to run this script."
    exit 1
fi

echo -e "${GREEN}✓${NC} Python found: $PYTHON_CMD"

# Check if git is available
if ! command_exists git; then
    echo -e "${RED}Error: Git is not installed.${NC}"
    echo "Please install Git to clone the repository."
    exit 1
fi

echo -e "${GREEN}✓${NC} Git found\n"

# Navigate to script directory (persona-quiz folder) or current working directory
if [ -f "${BASH_SOURCE[0]}" ]; then
    SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
    cd "$SCRIPT_DIR" || exit 1
else
    # Script is being piped via curl, use current working directory
    SCRIPT_DIR="$(pwd)"
fi

# Check if we're in a git repository with index.html
if [ -d ".git" ] && [ -f "index.html" ]; then
    echo -e "${BLUE}Git repository detected.${NC}"
    # Check if running interactively (not piped)
    if [ -t 0 ]; then
        read -p "Do you want to pull latest changes? (y/n): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            echo -e "${BLUE}Pulling latest changes from GitHub...${NC}"
            git pull || echo -e "${YELLOW}Warning: Could not pull changes. Continuing with existing files...${NC}"
        else
            echo -e "${BLUE}Using current files...${NC}"
        fi
    else
        # Non-interactive mode (piped via curl), try to pull silently
        echo -e "${BLUE}Pulling latest changes from GitHub...${NC}"
        git pull || echo -e "${YELLOW}Warning: Could not pull changes. Continuing with existing files...${NC}"
    fi
elif [ ! -f "index.html" ]; then
    # If not a git repo and no index.html, clone the repository
    echo -e "${YELLOW}Repository not found. Cloning from GitHub...${NC}"
    WORK_DIR="$SCRIPT_DIR"
    
    # If script is in a temporary location (e.g., piped via curl), use current directory
    if [[ "$SCRIPT_DIR" == *"/tmp"* ]] || [ ! -d ".git" ]; then
        WORK_DIR="$(pwd)"
    fi
    
    cd "$WORK_DIR" || exit 1
    
    if [ -d "persona-quiz" ]; then
        echo -e "${YELLOW}persona-quiz directory already exists.${NC}"
        cd "persona-quiz" || exit 1
    else
        echo -e "${BLUE}Cloning repository from GitHub...${NC}"
        git clone "$REPO_URL" "persona-quiz"
        if [ $? -ne 0 ]; then
            echo -e "${RED}Error: Failed to clone repository.${NC}"
            echo "Please check your internet connection and repository URL."
            exit 1
        fi
        cd "persona-quiz" || exit 1
        echo -e "${GREEN}✓${NC} Repository cloned successfully"
    fi
fi

# Verify index.html exists
if [ ! -f "index.html" ]; then
    echo -e "${RED}Error: index.html not found in current directory.${NC}"
    echo "Current directory: $(pwd)"
    exit 1
fi

echo -e "${GREEN}✓${NC} Ready to deploy from: $(pwd)"

# Find an available port
PORT=$(find_available_port)
if [ "$PORT" != "$PORT" ]; then
    echo -e "${YELLOW}Port 8000 is busy. Using port $PORT instead.${NC}"
    URL="http://localhost:${PORT}/index.html"
fi

# Kill any existing server on this port
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo -e "${YELLOW}Killing existing server on port $PORT...${NC}"
    lsof -ti:$PORT | xargs kill -9 2>/dev/null
    sleep 1
fi

echo -e "\n${BLUE}Starting local web server on port $PORT...${NC}"

# Determine the correct Python HTTP server command
if [ "$PYTHON_CMD" = "python3" ]; then
    SERVER_CMD="$PYTHON_CMD -m http.server $PORT"
else
    SERVER_CMD="$PYTHON_CMD -m SimpleHTTPServer $PORT"
fi

# Start the server in the background
$SERVER_CMD > /dev/null 2>&1 &
SERVER_PID=$!

# Wait a moment for the server to start
sleep 2

# Check if server started successfully
if ! kill -0 $SERVER_PID 2>/dev/null; then
    echo -e "${RED}Error: Failed to start the web server.${NC}"
    exit 1
fi

echo -e "${GREEN}✓${NC} Server started successfully (PID: $SERVER_PID)"
echo -e "${GREEN}✓${NC} Server running at: ${BLUE}$URL${NC}"

# Open browser
echo -e "\n${BLUE}Opening browser...${NC}"

# Detect OS and open browser accordingly
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    open "$URL"
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    if command_exists xdg-open; then
        xdg-open "$URL"
    elif command_exists gnome-open; then
        gnome-open "$URL"
    else
        echo -e "${YELLOW}Could not automatically open browser.${NC}"
        echo "Please open: $URL"
    fi
elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "win32" ]]; then
    # Windows (Git Bash)
    start "$URL"
else
    echo -e "${YELLOW}Could not automatically open browser.${NC}"
    echo "Please open: $URL"
fi

echo -e "\n${GREEN}=== Setup Complete ===${NC}"
echo -e "Server is running at: ${BLUE}$URL${NC}"
echo -e "Press ${YELLOW}Ctrl+C${NC} to stop the server\n"

# Function to cleanup on exit
cleanup() {
    echo -e "\n${YELLOW}Stopping server...${NC}"
    kill $SERVER_PID 2>/dev/null
    echo -e "${GREEN}Server stopped.${NC}"
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Keep the script running
wait $SERVER_PID

