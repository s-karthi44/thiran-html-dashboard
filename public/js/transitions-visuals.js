window.TransitionsVisuals = {
  charts: {},
  renderReadinessDonut(transitions) {
    const el = document.getElementById('transitionsDonut');
    if (!el) return;
    if (this.charts.donut) this.charts.donut.destroy();
    const late = transitions.filter((t) => t.stage >= 4).length;
    const early = transitions.length - late;
    this.charts.donut = new Chart(el, {
      type: 'doughnut',
      data: {
        labels: [`Stage 4–6 (${late})`, `Stage 1–3 (${early})`],
        datasets: [{
          data: [late, early],
          backgroundColor: ['#2563eb', '#f59e0b'],
          borderWidth: 2,
          borderColor: '#ffffff',
        }],
      },
      options: {
        responsive: false,
        cutout: '66%',
        plugins: { legend: { display: false } },
      },
    });
  },
};
