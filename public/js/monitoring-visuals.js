window.MonitoringVisuals = {
  charts: {},
  renderChart(mode, employees) {
    const el = document.getElementById('monitoringChart');
    if (!el) return;
    if (this.charts.main) this.charts.main.destroy();

    if (mode === 'LOAD') {
      const sorted = [...employees].sort((a, b) => b.activeTasks - a.activeTasks).slice(0, 6);
      this.charts.main = new Chart(el, {
        type: 'bar',
        data: {
          labels: sorted.map((e) => e.name),
          datasets: [{
            label: 'Active Tasks',
            data: sorted.map((e) => e.activeTasks),
            backgroundColor: ['#4f46e5', '#6366f1', '#7c3aed', '#8b5cf6', '#0d9488', '#64748b'],
            borderRadius: 6,
          }],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { x: { beginAtZero: true, ticks: { stepSize: 2 } } },
        },
      });
    } else {
      const checkedIn = employees.filter((e) => e.attendance.state === 'checked_in').length;
      const onBreak = employees.filter((e) => e.attendance.state === 'on_break').length;
      const offline = employees.filter((e) => e.attendance.state === 'not_checked_in').length;
      this.charts.main = new Chart(el, {
        type: 'doughnut',
        data: {
          labels: [`Checked In (${checkedIn})`, `On Break (${onBreak})`, `Not Checked In (${offline})`],
          datasets: [{
            data: [checkedIn, onBreak, offline],
            backgroundColor: ['#0d9488', '#f59e0b', '#cbd5e1'],
            borderWidth: 2,
            borderColor: '#ffffff',
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '66%',
          plugins: { legend: { position: 'right', labels: { boxWidth: 10, font: { size: 11 } } } },
        },
      });
    }
  },
};
