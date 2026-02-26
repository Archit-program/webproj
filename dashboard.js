Chart.defaults.font.family = "'Segoe UI', sans-serif";
Chart.defaults.color = '#64748b';

const mixedChart = new Chart(document.getElementById('mixedChart').getContext('2d'), {
    type: 'bar',
    data: { 
        labels: [
            '-3h', '-2h', '-1h', 'Now', '+1h', '+2h'
        ], 
        datasets: [
        { 
            type: 'line', label: 'Day-Ahead Profile', 
            data: [7800, 7950, 8100, 8200, 8500, 8800], 
            borderColor: '#ef4444', borderWidth: 2, 
            borderDash: [5, 5], 
            tension: 0.4 
        },
        { 
            type: 'bar', 
            label: 'Baseload Generation', 
            data: [7500, 7500, 7500, 7500, 7500, 7500], 
            backgroundColor: '#cbd5e0', 
            borderRadius: 4 
        },
        { 
            type: 'bar', 
            label: 'Peaker Fill', 
            data: [300, 450, 600, 704, null, null], 
            backgroundColor: '#4f46e5', 
            borderRadius: 4 
        }
    ]}, 
    options: { 
        responsive: true, 
        maintainAspectRatio: false, 
        scales: {
            x: {
                stacked: true 
            }, 
            y: { 
                stacked: true, 
                min: 7000 
            } 
        }, 
        plugins: {
            legend: { 
                display: false 
            } 
        } 
    }
});

const polarChart = new Chart(document.getElementById('polarChart').getContext('2d'), {
    type: 'polarArea', 
    data: { 
        labels: [
            'Thermal Load', 
            'Line Congestion', 
            'Voltage Drop', 
            'Phase Angle Error'
        ], 
        datasets: [
            { 
                data: [80, 65, 30, 15], 
                backgroundColor: [
                    'rgba(239, 68, 68, 0.7)', 
                    'rgba(245, 158, 11, 0.7)', 
                    'rgba(16, 185, 129, 0.7)', 
                    'rgba(79, 70, 229, 0.7)'
                ] 
            }
        ] 
    },
    options: { 
        responsive: true, 
        maintainAspectRatio: false, 
        scales: { 
            r: { 
                display: false 
            } 
        }, 
        plugins: { 
            legend: { 
                display: false 
            } 
        } 
    }
});

const freqChart = new Chart(document.getElementById('lineChart').getContext('2d'), {
    type: 'line', 
    data: { 
        labels: ['1', '2', '3', '4', '5', '6'], 
        datasets: [
            { 
                data: [50.01, 50.05, 49.98, 49.95, 50.02, 50.02], 
                borderColor: '#10b981', 
                tension: 0.3, 
                pointRadius: 0, 
                borderWidth: 2 
            }
        ] 
    },
    options: { 
        responsive: true, 
        maintainAspectRatio: false, 
        scales: { 
            y: { 
                min: 49.8, 
                max: 50.2 
            } 
        }, 
        plugins: { 
            legend: { 
                display: false 
            } 
        } 
    }
});

setInterval(() => {
    let currentLoad = 8200 + Math.floor(Math.random() * 50 - 25);
    document.getElementById('live-load').innerText = currentLoad.toLocaleString();
    mixedChart.data.datasets[2].data[3] = currentLoad - 7500; 
    mixedChart.update('none');

    let north = Math.floor(currentLoad * 0.32);
    let south = Math.floor(currentLoad * 0.28);
    let east = Math.floor(currentLoad * 0.25);
    let west = currentLoad - (north + south + east);
    
    document.getElementById('sub-hub-val').innerText = currentLoad + ' MW';
    document.getElementById('sub-n-val').innerText = north + ' MW';
    document.getElementById('sub-s-val').innerText = south + ' MW';
    document.getElementById('sub-e-val').innerText = east + ' MW';
    document.getElementById('sub-w-val').innerText = west + ' MW';
    document.getElementById('ind-n').style.background = (north > 2635) ? 'var(--warning)' : 'var(--success)';

    let freq = (50 + (Math.random() * 0.08 - 0.04)).toFixed(3);
    let freqEl = document.getElementById('live-freq');
    freqEl.innerText = freq;
    freqEl.style.color = (freq < 49.98) ? 'var(--danger)' : 'var(--text-main)';
    freqChart.data.datasets[0].data.shift(); freqChart.data.datasets[0].data.push(parseFloat(freq)); freqChart.update('none');
}, 3000);