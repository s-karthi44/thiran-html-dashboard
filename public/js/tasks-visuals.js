// Chart.js Visuals for Executive Tasks & Delegation (/ceo/tasks)
window.TasksVisuals = {
  cadreDonut: null,
  deadlineChart: null,

  renderCadreDonut(tasks, onSliceClick) {
    const canvas = document.getElementById('cadreWorkloadDonut');
    if (!canvas || typeof Chart === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (this.cadreDonut) this.cadreDonut.destroy();

    const staffCount = tasks.filter(t => t.cadre === 'staff').length;
    const internCount = tasks.filter(t => t.cadre === 'intern').length;

    this.cadreDonut = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Staff', 'Interns'],
        datasets: [{
          data: [staffCount, internCount],
          backgroundColor: ['#2563EB', '#0D9488'],
          borderColor: '#FFFFFF',
          borderWidth: 2,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        onClick: (_, elements) => {
          if (elements.length > 0 && onSliceClick) {
            onSliceClick(elements[0].index === 0 ? 'staff' : 'intern');
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: { backgroundColor: '#0F172A', padding: 8, cornerRadius: 8 }
        }
      }
    });
  },

  renderDeadlineBars(tasks, onBarClick) {
    const canvas = document.getElementById('deadlineRadarChart');
    if (!canvas || typeof Chart === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (this.deadlineChart) this.deadlineChart.destroy();

    const labels = ['18 Dec', '22 Dec', '28 Dec', 'Jan+'];
    const counts = labels.map(l => tasks.filter(t => t.dueDate === l).length);
    const colors = ['#F59E0B', '#0EA5E9', '#4F46E5', '#94A3B8'];

    this.deadlineChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          data: counts,
          backgroundColor: colors,
          borderRadius: 6,
          barPercentage: 0.58
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onClick: (_, elements) => {
          if (elements.length > 0 && onBarClick) {
            onBarClick(labels[elements[0].index]);
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: { backgroundColor: '#0F172A', padding: 8, cornerRadius: 8 }
        },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { color: '#64748B', font: { size: 10, weight: '600' } } },
          y: { display: false, beginAtZero: true }
        }
      }
    });
  }
};
