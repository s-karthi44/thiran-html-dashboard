window.DecisionsVisuals = {
  charts: {},
  renderIdleMentorChart(items) {
    const el = document.getElementById('idleMentorChart');
    if (!el) return;
    if (this.charts.idle) this.charts.idle.destroy();
    const pending = items.filter((i) => i.status === 'PENDING');
    this.charts.idle = new Chart(el, {
      type: 'bar',
      data: {
        labels: pending.map((i) => i.person),
        datasets: [
          { label: 'Assigned Interns', data: pending.map((i) => i.assignedInternsCount), backgroundColor: '#0d9488', borderRadius: 4 },
          { label: 'Tasks (7d)', data: pending.map((i) => i.tasksDelegated7d), backgroundColor: '#f43f5e', borderRadius: 4 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 8, font: { size: 10 } } } },
        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
      },
    });
  },
};
