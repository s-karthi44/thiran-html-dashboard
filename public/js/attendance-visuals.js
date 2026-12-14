// Chart.js Visuals for Attendance (/attendance)
window.AttendanceVisuals = {
  trendChart: null,

  renderDailyTrend(days, people) {
    const canvas = document.getElementById('attendanceDailyChart');
    if (!canvas || typeof Chart === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (this.trendChart) this.trendChart.destroy();

    const labels = days.map(d => d.label);
    const counts = days.map(d => people.filter(p => p.records[d.key] === 'in' || p.records[d.key] === 'late').length);

    this.trendChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Checked In',
          data: counts,
          backgroundColor: counts.map(c => c > 0 ? '#0D9488' : '#E2E8F0'),
          borderRadius: 4,
          barPercentage: 0.65
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { backgroundColor: '#0F172A', padding: 8, cornerRadius: 8 }
        },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { color: '#64748B', font: { size: 9, weight: '600' } } },
          y: { display: false, min: 0, suggestedMax: 6 }
        }
      }
    });
  }
};
