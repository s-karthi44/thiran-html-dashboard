window.TasksCharts = {
  instances: {},
  renderAreaSparkline(canvasId, data) {
    const el = document.getElementById(canvasId);
    if (!el) return;
    if (this.instances[canvasId]) this.instances[canvasId].destroy();
    const ctx = el.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 44);
    grad.addColorStop(0, 'rgba(37, 99, 235, 0.25)');
    grad.addColorStop(1, 'rgba(37, 99, 235, 0.0)');

    this.instances[canvasId] = new Chart(el, {
      type: 'line',
      data: {
        labels: data.map((_, i) => i),
        datasets: [{
          data,
          borderColor: '#2563eb',
          backgroundColor: grad,
          borderWidth: 2,
          pointRadius: data.map((_, i) => (i === data.length - 1 ? 3.5 : 0)),
          pointBackgroundColor: '#2563eb',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 1.5,
          tension: 0.4,
          fill: true,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: {
          x: { display: false },
          y: { display: false, grid: { color: 'rgba(148,163,184,0.12)' } },
        },
      },
    });
  },
  renderMiniDonut(tasks) {
    const el = document.getElementById('miniWorkloadDonut');
    if (!el) return;
    if (this.instances.miniDonut) this.instances.miniDonut.destroy();
    const staff = tasks.filter((t) => t.assigneeRole === 'STAFF').length;
    const interns = tasks.filter((t) => t.assigneeRole === 'INTERN').length;
    this.instances.miniDonut = new Chart(el, {
      type: 'doughnut',
      data: {
        labels: ['Staff', 'Interns'],
        datasets: [{
          data: [staff, interns],
          backgroundColor: ['#2563eb', '#f59e0b'],
          borderWidth: 1.5,
          borderColor: '#ffffff',
        }],
      },
      options: {
        responsive: false,
        cutout: '66%',
        plugins: { legend: { display: false }, tooltip: { enabled: true } },
      },
    });
  },
};
