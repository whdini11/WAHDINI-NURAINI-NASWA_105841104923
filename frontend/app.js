document.addEventListener('DOMContentLoaded', () => {
    // State
    let currentAlgo = 'rr'; // 'rr' or 'lc'
    let autoTrafficInterval = null;

    // Elements
    const btnRR = document.getElementById('algo-rr');
    const btnLC = document.getElementById('algo-lc');
    const algoDesc = document.getElementById('algo-desc');
    const lbBadge = document.getElementById('lb-badge-algo');
    const logConsole = document.getElementById('log-console');

    // Algorithm Toggle
    btnRR.addEventListener('click', () => setAlgorithm('rr'));
    btnLC.addEventListener('click', () => setAlgorithm('lc'));

    function setAlgorithm(algo) {
        currentAlgo = algo;
        if (algo === 'rr') {
            btnRR.classList.add('active');
            btnLC.classList.remove('active');
            algoDesc.textContent = "Distributes requests sequentially among all servers in order.";
            lbBadge.textContent = "ROUND ROBIN";
        } else {
            btnLC.classList.add('active');
            btnRR.classList.remove('active');
            algoDesc.textContent = "Sends requests to the server with the fewest active connections.";
            lbBadge.textContent = "LEAST CONNECTION";
        }
        addLog(`[SYSTEM] Switched algorithm to ${algo.toUpperCase()}`, 'text-system');
    }

    // Delay Sliders
    for (let i = 1; i <= 3; i++) {
        const slider = document.getElementById(`delay-${i}`);
        const valSpan = document.getElementById(`val-${i}`);
        
        slider.addEventListener('input', (e) => {
            const ms = e.target.value;
            valSpan.textContent = (ms / 1000).toFixed(1) + 's';
        });

        slider.addEventListener('change', async (e) => {
            const ms = parseInt(e.target.value);
            try {
                await fetch(`/server${i}/config/delay`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ delay: ms })
                });
                addLog(`[SYSTEM] Server ${i} delay set to ${ms}ms`, 'text-system');
            } catch (err) {
                console.error(`Error setting delay for server ${i}:`, err);
            }
        });
    }

    // Traffic Generator
    document.getElementById('btn-send-1').addEventListener('click', () => sendRequest());
    document.getElementById('btn-send-10').addEventListener('click', () => {
        let count = 0;
        const intv = setInterval(() => {
            sendRequest();
            count++;
            if (count >= 10) clearInterval(intv);
        }, 150);
    });

    // Auto Traffic
    const toggleAuto = document.getElementById('toggle-auto');
    toggleAuto.addEventListener('change', (e) => {
        if (e.target.checked) {
            autoTrafficInterval = setInterval(() => sendRequest(), 1000);
            addLog('[SYSTEM] Auto traffic started', 'text-system');
        } else {
            clearInterval(autoTrafficInterval);
            addLog('[SYSTEM] Auto traffic stopped', 'text-system');
        }
    });

    // Send Request Logic
    async function sendRequest() {
        const id = Math.floor(Math.random() * 10000);
        const url = currentAlgo === 'rr' ? `/api/rr/request?id=${id}` : `/api/lc/request?id=${id}`;
        
        // Visual feedback client -> LB
        const lbNode = document.querySelector('.lb-node');
        pulseNode(lbNode);

        try {
            const res = await fetch(url);
            const data = await res.json();
            
            // Log response
            const serverNum = data.server.split('-')[1]; // e.g., "Server-1" -> "1"
            addLog(`[REQUEST] ID ${data.request_id} handled by ${data.server} (Delayed ${data.delay_simulated}ms)`, 'text-req');
            
            // Visual feedback LB -> Server
            const serverNode = document.getElementById(`box-s${serverNum}`);
            if (serverNode) pulseNode(serverNode);

        } catch (err) {
            addLog(`[ERROR] Request failed`, 'text-err');
        }
    }

    function pulseNode(element) {
        element.classList.add('node-active');
        setTimeout(() => element.classList.remove('node-active'), 200);
    }

    // Logger
    function addLog(message, className) {
        const line = document.createElement('div');
        line.className = `log-line ${className}`;
        line.textContent = message;
        logConsole.appendChild(line);
        logConsole.scrollTop = logConsole.scrollHeight;

        // keep max 50 lines
        if (logConsole.children.length > 50) {
            logConsole.removeChild(logConsole.firstChild);
        }
    }

    // Poller for Server Status
    async function pollStatus() {
        for (let i = 1; i <= 3; i++) {
            try {
                const res = await fetch(`/server${i}/status`);
                if (!res.ok) continue;
                const data = await res.json();
                
                document.getElementById(`active-${i}`).textContent = data.activeRequests;
                document.getElementById(`total-${i}`).textContent = data.totalRequests;
                
                // update slider just in case it's out of sync
                const slider = document.getElementById(`delay-${i}`);
                if (document.activeElement !== slider) {
                    slider.value = data.currentDelay;
                    document.getElementById(`val-${i}`).textContent = (data.currentDelay / 1000).toFixed(1) + 's';
                }
            } catch (err) {
                // sileng ignore poll errors if server is down
            }
        }
    }

    // Start polling every 500ms
    setInterval(pollStatus, 500);
});
