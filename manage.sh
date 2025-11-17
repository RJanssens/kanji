#!/bin/bash

# Kanji Learning App Management Script
# Manages frontend (Angular) and backend (Spring Boot) services

# Configuration
FRONTEND_DIR="frontend"
BACKEND_DIR="backend"
MAVEN_BIN="/c/data/tools/apache-maven-3.9.11-bin/apache-maven-3.9.11/bin/mvn"
FRONTEND_PORT=4200
BACKEND_PORT=8081

# Color output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored messages
print_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if a port is in use
check_port() {
    local port=$1
    netstat -ano | grep ":$port " | grep "LISTENING" > /dev/null 2>&1
    return $?
}

# Function to get PID using a port
get_pid_by_port() {
    local port=$1
    netstat -ano | grep ":$port " | grep "LISTENING" | awk '{print $5}' | head -1
}

# Function to kill process by PID
kill_process() {
    local pid=$1
    if [ -n "$pid" ]; then
        print_info "Killing process $pid..."
        taskkill //F //PID "$pid" > /dev/null 2>&1
        if [ $? -eq 0 ]; then
            print_info "Process $pid killed successfully"
            return 0
        else
            print_error "Failed to kill process $pid"
            return 1
        fi
    fi
    return 1
}

# Function to kill process by port
kill_by_port() {
    local port=$1
    local service=$2
    if check_port $port; then
        print_warn "$service is running on port $port"
        local pid=$(get_pid_by_port $port)
        kill_process "$pid"
        sleep 2
    else
        print_info "$service is not running on port $port"
    fi
}

# Function to start frontend
start_frontend() {
    print_info "Starting frontend..."

    if check_port $FRONTEND_PORT; then
        print_warn "Frontend is already running on port $FRONTEND_PORT"
        return 1
    fi

    cd "$FRONTEND_DIR" || {
        print_error "Frontend directory not found"
        return 1
    }

    print_info "Installing frontend dependencies..."
    npm install --legacy-peer-deps

    print_info "Starting Angular dev server..."
    npm start &
    local frontend_pid=$!

    cd ..
    print_info "Frontend started with PID $frontend_pid"
    echo $frontend_pid > .frontend.pid

    print_info "Frontend will be available at http://localhost:$FRONTEND_PORT"
}

# Function to start backend
start_backend() {
    print_info "Starting backend..."

    if check_port $BACKEND_PORT; then
        print_warn "Backend is already running on port $BACKEND_PORT"
        return 1
    fi

    cd "$BACKEND_DIR" || {
        print_error "Backend directory not found"
        return 1
    }

    print_info "Starting Spring Boot application..."
    "$MAVEN_BIN" spring-boot:run &
    local backend_pid=$!

    cd ..
    print_info "Backend started with PID $backend_pid"
    echo $backend_pid > .backend.pid

    print_info "Backend will be available at http://localhost:$BACKEND_PORT/api"
}

# Function to stop frontend
stop_frontend() {
    print_info "Stopping frontend..."
    kill_by_port $FRONTEND_PORT "Frontend"

    # Also try to kill by saved PID
    if [ -f .frontend.pid ]; then
        local pid=$(cat .frontend.pid)
        kill_process "$pid"
        rm -f .frontend.pid
    fi
}

# Function to stop backend
stop_backend() {
    print_info "Stopping backend..."
    kill_by_port $BACKEND_PORT "Backend"

    # Also try to kill by saved PID
    if [ -f .backend.pid ]; then
        local pid=$(cat .backend.pid)
        kill_process "$pid"
        rm -f .backend.pid
    fi

    # Kill any remaining Java processes related to kanji-learning
    print_info "Cleaning up Java processes..."
    ps aux | grep "kanji-learning" | grep -v grep | awk '{print $2}' | while read pid; do
        kill_process "$pid"
    done
}

# Function to show status
show_status() {
    print_info "Service Status:"
    echo ""

    if check_port $FRONTEND_PORT; then
        local frontend_pid=$(get_pid_by_port $FRONTEND_PORT)
        echo -e "  ${GREEN}✓${NC} Frontend is ${GREEN}running${NC} on port $FRONTEND_PORT (PID: $frontend_pid)"
        echo "    URL: http://localhost:$FRONTEND_PORT"
    else
        echo -e "  ${RED}✗${NC} Frontend is ${RED}not running${NC}"
    fi

    echo ""

    if check_port $BACKEND_PORT; then
        local backend_pid=$(get_pid_by_port $BACKEND_PORT)
        echo -e "  ${GREEN}✓${NC} Backend is ${GREEN}running${NC} on port $BACKEND_PORT (PID: $backend_pid)"
        echo "    URL: http://localhost:$BACKEND_PORT/api"
    else
        echo -e "  ${RED}✗${NC} Backend is ${RED}not running${NC}"
    fi

    echo ""
}

# Function to restart services
restart_frontend() {
    stop_frontend
    sleep 2
    start_frontend
}

restart_backend() {
    stop_backend
    sleep 2
    start_backend
}

# Function to start all services
start_all() {
    print_info "Starting all services..."
    start_backend
    sleep 5  # Wait for backend to initialize
    start_frontend
    echo ""
    show_status
}

# Function to stop all services
stop_all() {
    print_info "Stopping all services..."
    stop_frontend
    stop_backend
}

# Function to restart all services
restart_all() {
    stop_all
    sleep 3
    start_all
}

# Function to show help
show_help() {
    cat << EOF
Kanji Learning App Management Script

Usage: ./manage.sh [command]

Commands:
  start                Start both frontend and backend
  stop                 Stop both frontend and backend
  restart              Restart both frontend and backend

  start-frontend       Start only the frontend
  stop-frontend        Stop only the frontend
  restart-frontend     Restart the frontend

  start-backend        Start only the backend
  stop-backend         Stop only the backend
  restart-backend      Restart the backend

  status               Show status of services
  help                 Show this help message

Examples:
  ./manage.sh start             # Start all services
  ./manage.sh stop              # Stop all services
  ./manage.sh restart-backend   # Restart only backend
  ./manage.sh status            # Check service status

EOF
}

# Main script logic
case "${1:-}" in
    start)
        start_all
        ;;
    stop)
        stop_all
        ;;
    restart)
        restart_all
        ;;
    start-frontend)
        start_frontend
        ;;
    stop-frontend)
        stop_frontend
        ;;
    restart-frontend)
        restart_frontend
        ;;
    start-backend)
        start_backend
        ;;
    stop-backend)
        stop_backend
        ;;
    restart-backend)
        restart_backend
        ;;
    status)
        show_status
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        print_error "Unknown command: ${1:-}"
        echo ""
        show_help
        exit 1
        ;;
esac
