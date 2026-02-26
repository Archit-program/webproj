Chart.defaults.font.family = "georgia";
const radarChart = new Chart(document.getElementById('radarChart').getContext('2d'), {
    type: 'radar', data: { 
        labels: [
            'Sub-A (North)', 
            'Sub-B (East)', 
            'Sub-C (South)', 
            'Sub-D (West)', 
            'Sub-E (Central)'
        ],
        datasets: [
            { 
                label: 'Thermal Load (%)',
                data: [65, 45, 88, 55, 72], 
                backgroundColor: 'rgba(245, 158, 11, 0.2)', 
                borderColor: '#f59e0b', 
                pointBackgroundColor: '#ef4444', 
                borderWidth: 2 
            }
        ] 
    },
    options: {
        responsive: true, 
        maintainAspectRatio: false, 
        scales: {
            r: {
                min: 0, 
                max: 100, 
                ticks: {
                    display: false 
                } 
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
    let temp = 82 + Math.floor(Math.random() * 5);
    document.getElementById('live-temp').innerText = temp;
    radarChart.data.datasets[0].data[2] = temp + 4; radarChart.update('none');
}, 3000);