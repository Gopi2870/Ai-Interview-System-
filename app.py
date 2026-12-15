import os
import sys
import subprocess
import time
import threading
import shutil
import platform
import signal

# Define a global list to hold process references for cleanup
processes = []

def check_command_exists(cmd_list, name):
    """Check if any command in the list exists in the system PATH."""
    for cmd in cmd_list:
        if shutil.which(cmd):
            return True
    print(f"❌ Error: {name} is not installed or not found in PATH.")
    return False

def verify_environment():
    """Verify that all necessary directories, files, and commands exist."""
    print("🔍 Verifying project structure and dependencies...")
    
    # 1. Check directories
    if not os.path.isdir("backend"):
        print("❌ Error: 'backend' directory not found.")
        sys.exit(1)
    if not os.path.isdir("frontend"):
        print("❌ Error: 'frontend' directory not found.")
        sys.exit(1)
        
    # 2. Check essential files
    if not os.path.isfile(os.path.join("backend", "main.py")):
        print("❌ Error: 'backend/main.py' not found.")
        sys.exit(1)
    if not os.path.isfile(os.path.join("frontend", "package.json")):
        print("❌ Error: 'frontend/package.json' not found.")
        sys.exit(1)

    # 3. Check Python
    python_cmds = ["python", "python3"] if platform.system() != "Windows" else ["python.exe", "python"]
    if not check_command_exists(python_cmds, "Python"):
        sys.exit(1)
        
    # 4. Check Node.js
    node_cmds = ["node", "node.exe"]
    if not check_command_exists(node_cmds, "Node.js"):
        sys.exit(1)

    # 5. Check npm
    npm_cmd = "npm.cmd" if platform.system() == "Windows" else "npm"
    if not check_command_exists([npm_cmd], "npm"):
        sys.exit(1)
        
    # 6. Check Uvicorn
    try:
        subprocess.run(
            [sys.executable, "-m", "uvicorn", "--version"], 
            stdout=subprocess.DEVNULL, 
            stderr=subprocess.DEVNULL, 
            check=True
        )
    except (subprocess.CalledProcessError, FileNotFoundError):
        print("❌ Error: Uvicorn is not installed in the current Python environment.")
        print("   Please install it using: pip install uvicorn fastapi")
        sys.exit(1)

    print("✅ All checks passed!\n")
    return npm_cmd

def stream_output(process, prefix):
    """Reads output from the process and prints it with a prefix."""
    try:
        for line in iter(process.stdout.readline, ''):
            if line:
                print(f"[{prefix}] {line.strip()}")
    except Exception:
        pass # Ignore errors if the stream gets closed

def start_backend():
    """Start the FastAPI backend server."""
    print("🚀 Starting Backend...")
    try:
        process = subprocess.Popen(
            [sys.executable, "-m", "uvicorn", "app.main:app", "--reload"],
            cwd="backend",
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            bufsize=1
        )
        processes.append(('Backend', process))
        print("✅ Backend Running at http://localhost:8000")
        
        # Start a daemon thread to read and print the output
        threading.Thread(target=stream_output, args=(process, "BACKEND"), daemon=True).start()
    except Exception as e:
        print(f"❌ Failed to start Backend: {e}")
        sys.exit(1)

def start_frontend(npm_cmd):
    """Start the React (Vite) frontend server."""
    print("🌐 Starting Frontend...")
    try:
        process = subprocess.Popen(
            [npm_cmd, "run", "dev"],
            cwd="frontend",
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            bufsize=1
        )
        processes.append(('Frontend', process))
        print("✅ Frontend Running at http://localhost:5173")
        
        # Start a daemon thread to read and print the output
        threading.Thread(target=stream_output, args=(process, "FRONTEND"), daemon=True).start()
    except Exception as e:
        print(f"❌ Failed to start Frontend: {e}")
        sys.exit(1)

def cleanup(signum=None, frame=None):
    """Terminates all child processes gracefully."""
    print("\n🛑 Shutting down servers gracefully...")
    for name, p in processes:
        if p.poll() is None:
            print(f"Stopping {name}...")
            if platform.system() == "Windows":
                # Use taskkill to cleanly kill the process tree on Windows to prevent orphaned Node/Vite processes
                subprocess.call(['taskkill', '/F', '/T', '/PID', str(p.pid)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            else:
                p.terminate()
            
            try:
                p.wait(timeout=5)
            except subprocess.TimeoutExpired:
                print(f"⚠️ {name} did not terminate in time. Forcing kill...")
                p.kill()
    print("✅ Shutdown complete. Goodbye!")
    sys.exit(0)

def main():
    # Setup signal handlers for graceful termination
    signal.signal(signal.SIGINT, cleanup)
    if platform.system() != "Windows":
        signal.signal(signal.SIGTERM, cleanup)
        
    npm_cmd = verify_environment()
    
    # 1. Start the FastAPI backend
    start_backend()
    
    # 2. Wait a few seconds for the backend to initialize
    print("⏳ Waiting 3 seconds for backend to initialize...")
    time.sleep(3)
    
    # 3. Start the React frontend
    start_frontend(npm_cmd)
    
    print("\n🌟 Both servers are running simultaneously!")
    print("   Press Ctrl + C to stop both servers.\n")
    
    try:
        # Keep main thread alive and monitor child processes
        while True:
            for name, p in processes:
                # poll() returns None if process is still running, else exit code
                if p.poll() is not None:
                    print(f"\n❌ {name} exited unexpectedly with return code {p.returncode}")
                    cleanup()
            time.sleep(1)
    except KeyboardInterrupt:
        # Catch KeyboardInterrupt explicitly if not handled by signal
        cleanup()

if __name__ == "__main__":
    main()
