Chart.defaults.font.family = "'Segoe UI', sans-serif";
new Chart(document.getElementById('scatterChart').getContext('2d'), {
    type: 'scatter', 
    data: { 
        datasets: [
            { 
                label: 'Normal Operating Range', 
                data: Array.from(
                    {
                        length: 60
                    }, () => (
                        {
                            x: 50 + (Math.random() * 0.1 - 0.05), 
                            y: 230 + (Math.random() * 5 - 2.5) 
                        }
                    )
                ), 
                backgroundColor: '#4f46e5' 
            },
            { 
                label: 'Tripped Relays', 
                data: [{ 
                    x: 49.85, 
                    y: 215 
                }, 
                { 
                    x: 50.15, y: 245 
                }
            ], 
            backgroundColor: '#ef4444', 
            pointRadius: 8, 
            pointHoverRadius: 10 
            }
        ]
    }, 
    options: { 
        responsive: true, 
        maintainAspectRatio: false, 
        scales: { 
            x: { 
                title: { 
                    display: true, 
                    text: 'Frequency (Hz)' 
                } 
            }, 
            y: { 
                title: { 
                    display: true, 
                    text: 'Voltage (kV)' 
                } 
            } 
        } 
    }
}
);