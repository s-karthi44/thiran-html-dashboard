// Chart.js Visuals for Operational Calendar & Commitments
window.CalendarVisuals = {
  donutChart: null,

  renderMixDonut(events) {
    const canvas = document.getElementById('calendarMixDonut');
    if (!canvas || typeof Chart === 'undefined') return;

    const tasksCount = events.filter(e => e.category === 'task').length;
    const milestonesCount = events.filter(e => e.category === 'milestone' || e.category === 'review').length;
    const holidaysCount = events.filter(e => e.category === 'holiday').length || 1;
    const workingDays = 26;
    const offSundays = 4;

    const data = [workingDays, offSundays, holidaysCount, tasksCount, milestonesCount];
    const labels = [
      `Working Days (${workingDays})`,
      `Off Sundays (${offSundays})`,
      `Public Holiday (${holidaysCount})`,
      `Tasks (${tasksCount})`,
      `Milestones & Reviews (${milestonesCount})`
    ];
    const colors = ['#10B981', '#CBD5E1', '#F43F5E', '#2563EB', '#7C3AED'];

    if (this.donutChart) {
      this.donutChart.destroy();
    }

    this.donutChart = new Chart(canvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: colors,
          borderColor: '#FFFFFF',
          borderWidth: 2,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0F172A',
            titleFont: { family: 'Plus Jakarta Sans, Inter, sans-serif', size: 11, weight: '600' },
            bodyFont: { family: 'Inter, sans-serif', size: 11 },
            padding: 8,
            cornerRadius: 8
          }
        }
      }
    });

    // Update right-aligned legend
    const legendEl = document.getElementById('calendarDonutLegend');
    if (legendEl) {
      const items = [
        { label: 'Working Days', count: workingDays, color: 'bg-emerald-500' },
        { label: 'Off Sundays', count: offSundays, color: 'bg-slate-300' },
        { label: 'Public Holiday', count: holidaysCount, color: 'bg-rose-500' },
        { label: 'Tasks', count: tasksCount, color: 'bg-blue-600' },
        { label: 'Milestones', count: milestonesCount, color: 'bg-violet-600' }
      ];
      legendEl.innerHTML = items.map(it => `
        <div class="flex items-center justify-between text-[11px]">
          <span class="flex items-center gap-1.5 text-slate-600 font-medium">
            <span class="w-2 h-2 rounded-full ${it.color}"></span>${it.label}
          </span>
          <span class="font-bold text-slate-800">${it.count}</span>
        </div>
      `).join('');
    }
  }
};
