// Chart.js Visuals for Admin Home (public/index.html)
window.HomeVisuals = {
  comboChart: null,
  radarChart: null,
  hourlyChart: null,
  domainDonutChart: null,

  renderHourlyErrorBars() {
    const canvas = document.getElementById('hourlyErrorChart');
    if (!canvas || typeof Chart === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (this.hourlyChart) this.hourlyChart.destroy();

    const labels = ['00:00', '', '', '', '04:00', '', '', '', '08:00', '10:19', '', '', '', '', '', '15:00', '', '', '', '20:00', '', '', '', '23:00'];
    const values = [3, 4, 5, 4, 6, 5, 7, 6, 12, 18, 9, 7, 8, 6, 7, 10, 8, 9, 11, 21, 14, 7, 5, 4];
    const trend = values.map((_, i) => 5 + i * 0.35);

    this.hourlyChart = new Chart(ctx, {
      data: {
        labels,
        datasets: [
          {
            type: 'line',
            data: trend,
            borderColor: '#94A3B8',
            borderDash: [3, 3],
            borderWidth: 1.5,
            pointRadius: 0,
            tension: 0.2
          },
          {
            type: 'bar',
            data: values,
            backgroundColor: values.map(v => v >= 12 ? '#F43F5E' : '#93C5FD'),
            borderRadius: 4,
            barPercentage: 0.72
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { backgroundColor: '#0F172A', padding: 8, cornerRadius: 8 }
        },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { color: '#64748B', font: { size: 10 }, maxRotation: 0, autoSkip: false } },
          y: { display: false, min: 0, max: 25 }
        }
      }
    });
  },

  renderDomainDonut() {
    const canvas = document.getElementById('domainCoverageDonut');
    if (!canvas || typeof Chart === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (this.domainDonutChart) this.domainDonutChart.destroy();

    this.domainDonutChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['AI / ML', 'Web Development', 'Data Science', 'Unassigned'],
        datasets: [{
          data: [2, 2, 1, 3],
          backgroundColor: ['#10B981', '#6366F1', '#F59E0B', '#CBD5E1'],
          borderColor: '#FFFFFF',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '62%',
        plugins: { legend: { display: false } }
      }
    });
  },

  renderOrgHealthRadar() {
    const canvas = document.getElementById('orgHealthRadarChart');
    if (!canvas || typeof Chart === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (this.radarChart) this.radarChart.destroy();

    this.radarChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['Admissions', 'Workforce', 'SLA Approvals', 'System Stability', 'Review Cadence'],
        datasets: [
          {
            label: 'Current Index',
            data: [100, 84, 40, 65, 50],
            backgroundColor: 'rgba(37, 99, 235, 0.18)',
            borderColor: '#2563EB',
            borderWidth: 2,
            pointBackgroundColor: '#2563EB',
            pointRadius: 3
          },
          {
            label: 'Target Benchmark',
            data: [100, 95, 90, 95, 90],
            backgroundColor: 'rgba(16, 185, 129, 0.06)',
            borderColor: '#10B981',
            borderDash: [4, 4],
            borderWidth: 1.5,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: { display: false, stepSize: 25 },
            grid: { color: '#E2E8F0' },
            angleLines: { color: '#E2E8F0' },
            pointLabels: { color: '#475569', font: { size: 10, weight: '600' } }
          }
        }
      }
    });
  },

  renderSparkline(canvasId, data, strokeColor, fillTop, fillBottom) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === 'undefined') return;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 44);
    grad.addColorStop(0, fillTop);
    grad.addColorStop(1, fillBottom);

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map((_, i) => i),
        datasets: [{
          data,
          borderColor: strokeColor,
          borderWidth: 2,
          backgroundColor: grad,
          fill: true,
          tension: 0.42,
          pointRadius: 0,
          pointHoverRadius: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } }
      }
    });
  },

  renderComboTrend(rangeKey = '7D') {
    const canvas = document.getElementById('homeAlertComboChart');
    if (!canvas || typeof Chart === 'undefined') return;
    const ctx = canvas.getContext('2d');
    const dataset = window.HomeStore.alertTrend[rangeKey] || window.HomeStore.alertTrend['7D'];

    if (this.comboChart) this.comboChart.destroy();

    this.comboChart = new Chart(ctx, {
      data: {
        labels: dataset.labels,
        datasets: [
          {
            type: 'line',
            label: 'Resolution %',
            data: dataset.resolutionPct,
            yAxisID: 'y1',
            borderColor: '#10B981',
            backgroundColor: '#10B981',
            borderWidth: 2.5,
            tension: 0.38,
            pointRadius: 4,
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#10B981',
            pointBorderWidth: 2,
            pointHoverRadius: 6
          },
          {
            type: 'bar',
            label: 'Active alerts',
            data: dataset.alerts,
            yAxisID: 'y',
            backgroundColor: dataset.labels.map((_, i) => i === dataset.labels.length - 1 ? '#2563EB' : '#93C5FD'),
            borderRadius: 6,
            barPercentage: 0.52,
            categoryPercentage: 0.72
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0F172A',
            titleColor: '#F8FAFC',
            bodyColor: '#E2E8F0',
            padding: 10,
            cornerRadius: 10,
            titleFont: { family: 'Plus Jakarta Sans, Inter, sans-serif', size: 11, weight: '700' },
            bodyFont: { family: 'Inter, sans-serif', size: 11 }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: '#64748B', font: { size: 10, weight: '600' } }
          },
          y: {
            position: 'left',
            min: 0,
            max: 60,
            grid: { color: '#F1F5F9' },
            border: { display: false },
            ticks: { color: '#94A3B8', font: { size: 10 }, stepSize: 15 }
          },
          y1: {
            position: 'right',
            min: 80,
            max: 100,
            grid: { display: false },
            border: { display: false },
            ticks: { color: '#10B981', font: { size: 10 }, callback: v => v + '%' }
          }
        }
      }
    });
  }
};
