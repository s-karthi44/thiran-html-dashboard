window.OrgVisuals = {
  charts: {},
  renderRatioDonut(employeesCount, internsCount) {
    const el = document.getElementById('orgRatioDonut');
    if (!el) return;
    if (this.charts.ratio) this.charts.ratio.destroy();
    this.charts.ratio = new Chart(el, {
      type: 'doughnut',
      data: {
        labels: [`Employees (${employeesCount})`, `Interns (${internsCount})`],
        datasets: [{
          data: [employeesCount, internsCount],
          backgroundColor: ['#0f172a', '#2563eb'],
          borderWidth: 2,
          borderColor: '#ffffff',
        }],
      },
      options: {
        responsive: false,
        cutout: '68%',
        plugins: { legend: { display: false } },
      },
    });
  },
};
