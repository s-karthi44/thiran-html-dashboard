window.AssignmentsVisuals = {
  charts: {},
  renderSpanSparkline() {
    const el = document.getElementById('spanSpark');
    if (!el) return;
    if (this.charts.spark) this.charts.spark.destroy();
    this.charts.spark = new Chart(el, {
      type: 'line',
      data: {
        labels: [1, 2, 3, 4, 5],
        datasets: [{ data: [1.8, 2.0, 2.2, 2.4, 2.5], borderColor: '#7c3aed', borderWidth: 2, pointRadius: 0, tension: 0.4 }],
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } } },
    });
  },
  renderSpanStackedBar(nodes) {
    const el = document.getElementById('spanBarChart');
    if (!el) return;
    if (this.charts.bar) this.charts.bar.destroy();
    const sups = nodes.filter((n) => n.staffCount + n.internCount > 0).slice(0, 5);
    this.charts.bar = new Chart(el, {
      type: 'bar',
      data: {
        labels: sups.map((s) => s.name),
        datasets: [
          { label: 'Staff', data: sups.map((s) => s.staffCount), backgroundColor: '#2563eb', borderRadius: 4 },
          { label: 'Interns', data: sups.map((s) => s.internCount), backgroundColor: '#0d9488', borderRadius: 4 },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } },
        scales: { x: { stacked: true, beginAtZero: true }, y: { stacked: true } },
      },
    });
  },
};
