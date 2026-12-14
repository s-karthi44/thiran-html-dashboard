window.ReportsVisuals = {
  charts: {},
  renderExecRadar() {
    const el = document.getElementById('execRadarChart');
    if (!el) return;
    if (this.charts.radar) this.charts.radar.destroy();
    this.charts.radar = new Chart(el, {
      type: 'radar',
      data: {
        labels: ['Delivery Health', 'EOD Cadence', 'SLA Compliance', 'Mentor Span', 'Onboarding'],
        datasets: [
          { label: 'Current (W51)', data: [100, 78, 65, 82, 85], borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,0.18)', borderWidth: 2 },
          { label: 'Prior (W50)', data: [80, 70, 72, 75, 68], borderColor: '#94a3b8', backgroundColor: 'rgba(148,163,184,0.12)', borderWidth: 1.5 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } },
        scales: { r: { min: 0, max: 100, ticks: { display: false } } },
      },
    });
  },
  renderOpsCharts(mentorWorkload) {
    const cEl = document.getElementById('opsCohortChart');
    if (cEl) {
      if (this.charts.opsC) this.charts.opsC.destroy();
      this.charts.opsC = new Chart(cEl, {
        type: 'bar',
        data: {
          labels: ['Cohort'],
          datasets: [
            { label: 'Active Interns (8)', data: [8], backgroundColor: '#2563eb', borderRadius: 4 },
            { label: 'Inactive 14d (6)', data: [6], backgroundColor: '#f43f5e', borderRadius: 4 },
            { label: 'Onboarded (12)', data: [12], backgroundColor: '#10b981', borderRadius: 4 },
          ],
        },
        options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } } }, scales: { x: { stacked: true, display: false }, y: { stacked: true, display: false } } },
      });
    }
    const mEl = document.getElementById('opsMentorChart');
    if (mEl) {
      if (this.charts.opsM) this.charts.opsM.destroy();
      this.charts.opsM = new Chart(mEl, {
        type: 'bar',
        data: {
          labels: mentorWorkload.map((m) => m.name),
          datasets: [{ label: 'Active Mentees', data: mentorWorkload.map((m) => m.active), backgroundColor: '#0d9488', borderRadius: 4 }],
        },
        options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, ticks: { stepSize: 1 } } } },
      });
    }
  },
  renderSlaDonut(certsCnt, mentorsCnt) {
    const el = document.getElementById('slaDonut');
    if (!el) return;
    if (this.charts.sla) this.charts.sla.destroy();
    this.charts.sla = new Chart(el, {
      type: 'doughnut',
      data: {
        labels: ['Overdue Certs', 'Idle Mentors'],
        datasets: [{ data: [certsCnt, mentorsCnt], backgroundColor: ['#f59e0b', '#f43f5e'], borderWidth: 1.5, borderColor: '#ffffff' }],
      },
      options: { responsive: false, cutout: '65%', plugins: { legend: { display: false } } },
    });
  },
  renderRubricHistogram() {
    const el = document.getElementById('rubricChart');
    if (!el) return;
    if (this.charts.rubric) this.charts.rubric.destroy();
    this.charts.rubric = new Chart(el, {
      type: 'bar',
      data: {
        labels: ['0–2', '3–4', '5–6', '7–8', '9–10'],
        datasets: [{ label: 'Evaluations', data: [0, 1, 3, 5, 2], backgroundColor: '#2563eb', borderRadius: 6 }],
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } },
    });
  },
};
