window.ExecutionVisuals = {
  charts: {},
  renderPeopleSpark() {
    const el = document.getElementById('peopleSpark');
    if (!el) return;
    if (this.charts.spark) this.charts.spark.destroy();
    this.charts.spark = new Chart(el, {
      type: 'line',
      data: {
        labels: [1, 2, 3, 4, 5, 6],
        datasets: [{ data: [14, 15, 16, 17, 18, 19], borderColor: '#2563eb', borderWidth: 2, pointRadius: 0, tension: 0.4 }],
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } } },
    });
  },
  renderVelocity(mode, velocityData) {
    const el = document.getElementById('velocityChart');
    if (!el) return;
    if (this.charts.vel) this.charts.vel.destroy();
    const ctx = el.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 160);
    grad.addColorStop(0, 'rgba(37, 99, 235, 0.25)');
    grad.addColorStop(1, 'rgba(37, 99, 235, 0.0)');

    this.charts.vel = new Chart(el, {
      type: mode === 'AREA' ? 'line' : 'bar',
      data: {
        labels: velocityData.map((v) => v.date),
        datasets: [{
          label: 'Closed Items',
          data: velocityData.map((v) => v.closed),
          borderColor: '#2563eb',
          backgroundColor: mode === 'AREA' ? grad : '#2563eb',
          fill: mode === 'AREA',
          tension: 0.35,
          borderRadius: 6,
          pointRadius: velocityData.map((v) => (v.closed > 0 ? 5 : 2)),
          pointBackgroundColor: '#2563eb',
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
      },
    });
  },
  renderCapacityStacked(contributors) {
    const el = document.getElementById('capStackedChart');
    if (!el) return;
    if (this.charts.cap) this.charts.cap.destroy();
    const bands = [
      { label: 'Overloaded', count: contributors.filter((c) => c.capacity === 'Overloaded').length, color: '#f43f5e' },
      { label: 'Heavy', count: contributors.filter((c) => c.capacity === 'Heavy').length, color: '#f59e0b' },
      { label: 'Balanced', count: contributors.filter((c) => c.capacity === 'Balanced').length, color: '#10b981' },
      { label: 'Available', count: contributors.filter((c) => c.capacity === 'Available').length, color: '#0ea5e9' },
      { label: 'Leave (14d)', count: contributors.filter((c) => c.capacity === 'Leave (14d)').length, color: '#8b5cf6' },
    ];
    this.charts.cap = new Chart(el, {
      type: 'bar',
      data: {
        labels: ['Scope (18)'],
        datasets: bands.map((b) => ({ label: `${b.label} (${b.count})`, data: [b.count], backgroundColor: b.color, borderRadius: 4 })),
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } } },
        scales: { x: { stacked: true, display: false }, y: { stacked: true, display: false } },
      },
    });
  },
  renderSkillPool(contributors) {
    const el = document.getElementById('skillPoolChart');
    if (!el) return;
    if (this.charts.skill) this.charts.skill.destroy();
    const skills = ['React', 'Python', 'Java', 'Javascript', 'MERN Stack'];
    const counts = skills.map((s) => contributors.filter((c) => c.skills.includes(s)).length);
    this.charts.skill = new Chart(el, {
      type: 'bar',
      data: {
        labels: skills,
        datasets: [{ label: 'Contributors', data: counts, backgroundColor: '#2563eb', borderRadius: 4 }],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { x: { beginAtZero: true, ticks: { stepSize: 2 } } },
      },
    });
  },
};
