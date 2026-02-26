Chart.defaults.font.family = "'Segoe UI', sans-serif";
new Chart(document.getElementById('duckChart').getContext('2d'), {
    type: 'line', 
    data: { 
        labels: [
            '00:00',
            '04:00', 
            '08:00', 
            '12:00', 
            '16:00', 
            '20:00', 
            '24:00'
        ], 
        datasets: [
            { 
                label: 'Total Demand', 
                data: [2200, 2100, 2600, 2800, 2900, 3200, 2400], 
                borderColor: '#64748b', 
                borderDash: [5,5], 
                tension: 0.4 
            },
            { 
                label: 'Solar Output', 
                data: [0, 0, 800, 2100, 1500, 100, 0], 
                borderColor: '#f59e0b', 
                backgroundColor: 'rgba(245, 158, 11, 0.2)', 
                fill: true, 
                tension: 0.4 
            },
            { 
                label: 'Net Load', 
                data: [2200, 2100, 1800, 700, 1400, 3100, 2400], 
                borderColor: '#ef4444', 
                borderWidth: 3, 
                tension: 0.4 
            }
        ]
    }, 
    options: { 
        responsive: true, 
        maintainAspectRatio: false, 
        plugins: { 
            legend: { 
                position: 'top' 
            } 
        } 
    }
});

setInterval(() => {
    document.getElementById('live-solar').innerText = 850 + Math.floor(Math.random() * 20 - 10);
    document.getElementById('live-wind').innerText = (18.5 + (Math.random() * 2 - 1)).toFixed(1);
}, 3000);