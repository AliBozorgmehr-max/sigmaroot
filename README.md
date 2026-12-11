# SigmaRoot (by SocRoot · Ali Bozorgmehr · @Socroot)

A guided web tool that asks questions and generates a Sigma rule (YAML).
Everything runs in your browser. No data leaves your machine, no internet needed.

## Run it (pick one)

**1. Just open the file** – double-click `index.html`.

**2. Node.js** (no `npm install` needed)

    node server.js            # http://127.0.0.1:8080
    PORT=9090 node server.js  # custom port
    HOST=0.0.0.0 node server.js   # share on your local network

**3. Python**

    python3 -m http.server 8080
    # then open http://localhost:8080

**4. Docker**

    docker build -t sigmaroot .
    docker run -p 8080:80 sigmaroot
    # then open http://localhost:8080
