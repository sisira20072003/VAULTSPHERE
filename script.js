// script.js
const ctx = document.getElementById('healthChart').getContext('2d');
let healthChart;

// Initialize Chart
function initChart(data = [60, 70, 80, 90, 100]) {
    healthChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
            datasets: [{
                label: 'Heart Rate Trend',
                data: data,
                borderColor: '#2563eb',
                tension: 0.4
            }]
        }
    });
}

initChart();

document.getElementById('healthForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const hr = document.getElementById('heartRate').value;
    const stress = document.getElementById('stress').value;
    
    // Simulate Tri-Class Probabilistic Neural Network logic
    let classification = "Normal";
    let confidence = Math.floor(Math.random() * (99 - 85) + 85); // Simulated ML confidence

    if (hr > 100 || stress > 8) {
        classification = "High Risk - Monitor Closely";
    } else if (hr > 85 || stress > 5) {
        classification = "Elevated - Rest Suggested";
    }

    // Update UI
    document.getElementById('classificationResult').innerText = classification;
    document.getElementById('confidenceScore').innerText = confidence + "%";
    
    // Update Chart with new data point
    healthChart.data.datasets[0].data.shift();
    healthChart.data.datasets[0].data.push(hr);
    healthChart.update();
});