window.AnalyticsVisuals = {
  charts: {},
  renderPolarGauge() {
    const el = document.getElementById('polarGauge');
    if (!el) return;
    if (this.charts.polar) this.charts.polar.destroy();
    this.charts.polar = new Chart(el, {
      type: 'polarArea',
      data: {
        labels: ['Delivery Health (100%)', 'Hierarchy Mapped (67%)', 'Span Efficiency (75%)', 'Division Formalization (15%)'],
        datasets: [{
          data: [100, 67, 75, 15],
          backgroundColor: ['rgba(13, 148, 136, 0.72)', 'rgba(37, 99, 235, 0.72)', 'rgba(124, 58, 237, 0.72)', 'rgba(245, 158, 11, 0.72)'],
          borderWidth: 1.5,
          borderColor: '#ffffff',
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } } },
        scales: { r: { ticks: { display: false } } },
      },
    });
  },
  renderSpanChart(supervisors) {
    const el = document.getElementById('spanChartCanvas');
    if (!el) return;
    if (this.charts.span) this.charts.span.destroy();
    this.charts.span = new Chart(el, {
      type: 'bar',
      data: {
        labels: supervisors.map((s) => s.name),
        datasets: [
          { label: 'Staff', data: supervisors.map((s) => s.staff), backgroundColor: '#2563eb', borderRadius: 4 },
          { label: 'Interns', data: supervisors.map((s) => s.interns), backgroundColor: '#0d9488', borderRadius: 4 },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } },
        scales: { x: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 } }, y: { stacked: true } },
      },
    });
  },
  renderRatingDonut() {
    const el = document.getElementById('ratingDonut');
    if (!el) return;
    if (this.charts.rating) this.charts.rating.destroy();
    this.charts.rating = new Chart(el, {
      type: 'doughnut',
      data: {
        labels: ['Unrated (10)'],
        datasets: [{ data: [10], backgroundColor: ['#94a3b8'], borderWidth: 2, borderColor: '#ffffff' }],
      },
      options: { responsive: false, cutout: '68%', plugins: { legend: { display: false } } },
    });
  },
  renderPlacementBar() {
    const el = document.getElementById('placementCompareBar');
    if (!el) return;
    if (this.charts.place) this.charts.place.destroy();
    this.charts.place = new Chart(el, {
      type: 'bar',
      data: {
        labels: ['Assigned to Unit', 'Unassigned'],
        datasets: [{ data: [0, 10], backgroundColor: ['#10b981', '#2563eb'], borderRadius: 6 }],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { x: { beginAtZero: true, max: 10 } },
      },
    });
  },
};
