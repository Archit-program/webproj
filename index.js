// Live Clock
function updateClock() {
    const now = new Date();
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    document.getElementById('clock-display').innerText = now.toLocaleDateString('en-US', options);
}
setInterval(updateClock, 1000);
updateClock(); 

// SPA Navigation via Iframe
function switchTab(url, btn) {
    document.querySelectorAll('.nav-tabs button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('content-frame').src = url;
}

// Global Modal Data & Engine (Accessible by Child Iframes via window.parent.openModal)
const modalData = {
    'capacity': { icon: '<i class="fa-solid fa-battery-three-quarters"></i>', title: 'Total System Capacity', subtitle: 'National Power Grid Generation Allocation', boxes: [ { title: '12,500', label: 'TOTAL (MW)', color: '#4f46e5' }, { title: '8,200', label: 'ACTIVE (MW)', color: '#10b981' }, { title: '65%', label: 'UTILIZED', color: '#f59e0b' } ], details: [ { label: 'Control Protocol', value: 'Automatic Generation Control (AGC)' }, { label: 'Primary Baseload', value: 'Thermal (Coal) & Nuclear' }, { label: 'Spinning Reserve', value: '2.1 GW Available' } ] },
    'load': { icon: '<i class="fa-solid fa-bolt"></i>', title: 'Phase & Load Telemetry', subtitle: 'Real-time phasor measurement unit (PMU) data', boxes: [ { title: '8,204', label: 'ACTIVE POWER (MW)', color: '#f59e0b' }, { title: '1,450', label: 'REACTIVE POWER (MVAR)', color: '#4f46e5' }, { title: '0.92', label: 'POWER FACTOR (Cos Φ)', color: '#ef4444' } ], details: [ { label: 'Forecasting Profile', value: 'Historical Day-Ahead Profile' }, { label: 'Voltage Phase Angle (δ)', value: '-12.4 Degrees' }, { label: 'Load Shedding Threshold', value: '8,800 MW (Armed)' } ] },
    'economics': { icon: '<i class="fa-solid fa-file-invoice-dollar"></i>', title: 'Grid Economics', subtitle: 'Wholesale Dispatch Pricing', boxes: [ { title: '$42.50', label: 'MARGINAL COST / MWh', color: '#10b981' }, { title: '$18.00', label: 'BASELOAD COST', color: '#4f46e5' }, { title: '$110', label: 'PEAK GAS COST', color: '#ef4444' } ], details: [ { label: 'Current Pricing Tier', value: 'Tier 2 (Moderate Demand)' }, { label: 'Carbon Intensity', value: '412 gCO2/kWh' }, { label: 'Next Scheduled Tariff Hike', value: '17:00 (Evening Peak)' } ] },
    'frequency': { icon: '<i class="fa-solid fa-wave-square"></i>', title: 'System Inertia Dynamics', subtitle: 'Swing Equation & Grid Heartbeat', boxes: [ { title: '50.02', label: 'CURRENT (Hz)', color: '#10b981' }, { title: '-0.015', label: 'RoCoF (Hz/s)', color: '#f59e0b' }, { title: '14.2', label: 'INERTIA (GW·s)', color: '#4f46e5' } ], details: [ { label: 'Primary Control (Governor)', value: 'Active - Droop setting 4%' }, { label: 'Area Control Error (ACE)', value: '-12 MW' }, { label: 'Under-Frequency Trip', value: '49.20 Hz' } ] }
};

window.openModal = function(type) {
    const data = modalData[type]; if(!data) return;
    document.getElementById('modalIcon').innerHTML = data.icon; 
    document.getElementById('modalTitle').innerText = data.title; 
    document.getElementById('modalSubtitle').innerText = data.subtitle;
    document.getElementById('modalBoxes').innerHTML = data.boxes.map(box => `<div class="summary-box"><h3 style="color: ${box.color}">${box.title}</h3><p>${box.label}</p></div>`).join('');
    document.getElementById('modalDetails').innerHTML = data.details.map(row => `<div class="modal-details-row"><span>${row.label}</span><span>${row.value}</span></div>`).join('');
    document.getElementById('infoModal').classList.add('active');
}

function closeModal() { document.getElementById('infoModal').classList.remove('active'); }
document.getElementById('infoModal').addEventListener('click', e => { if(e.target === document.getElementById('infoModal')) closeModal(); });
window.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });