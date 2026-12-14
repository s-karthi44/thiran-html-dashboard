function renderShell(activeFile, pageTitle) {
  const groups = [
    {
      header: 'EXECUTIVE COMMAND',
      items: [
        { href: '/public/decisions.html', label: 'Decisions & Approvals' },
        { href: '/public/executive-tasks.html', label: 'Executive Tasks' },
        { href: '/public/calendar.html', label: 'Calendar' },
      ],
    },
    {
      header: 'WORKFORCE',
      items: [
        { href: '/public/workforce-directory.html', label: 'Workforce Directory' },
        { href: '/public/employee-monitoring.html', label: 'Employee Monitoring' },
        { href: '/public/attendance.html', label: 'Attendance' },
        { href: '/public/org-structure.html', label: 'Org Structure' },
        { href: '/public/departments.html', label: 'Departments & Seats' },
        { href: '/public/guided-transitions.html', label: 'Guided Transitions' },
        { href: '/public/workforce-mapping.html', label: 'Workforce Mapping' },
      ],
    },
    {
      header: 'INTELLIGENCE & EXECUTION',
      items: [
        { href: '/public/projects-execution.html', label: 'Projects & Execution' },
        { href: '/public/executive-reports.html', label: 'Executive Reports' },
        { href: '/public/analytics.html', label: 'Analytics' },
        { href: 'projects.html', label: 'Projects' },
      ],
    },
    {
      header: 'ORGANIZATION',
      items: [
        { href: 'index.html', label: 'Home' },
        { href: 'hr.html', label: 'HR Operations' },
        { href: 'mentor.html', label: 'Mentor Hub' },
      ],
    },
    {
      header: 'ACCOUNT',
      items: [
        { href: 'workspace.html', label: 'Employee / Intern View' },
      ],
    },
  ];

  const navHtml = groups
    .map(
      (g) => `
      <div class="mb-4">
        <p class="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">${g.header}</p>
        ${g.items
          .map((item) => {
            const isActive = item.href === activeFile && (activeFile !== 'index.html' || item.label === 'Home');
            return `<a href="${item.href}" class="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition ${
              isActive
                ? 'border-l-[3px] border-l-blue-600 bg-blue-50/90 font-medium text-blue-700'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }">${item.label}</a>`;
          })
          .join('')}
      </div>`
    )
    .join('');

  document.getElementById('app-sidebar').innerHTML = `
    <div class="px-4 py-4 border-b border-slate-100 flex items-center gap-2.5">
      <div class="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-sm">T</div>
      <div>
        <p class="text-sm font-bold text-slate-900 leading-tight">Thiran</p>
        <p class="text-[9px] font-semibold tracking-wider text-slate-400 uppercase">BY TARCIN</p>
      </div>
    </div>
    <nav class="flex-1 overflow-y-auto px-3 py-3">${navHtml}</nav>
    <div class="p-3 border-t border-slate-200 flex items-center gap-2.5">
      <div class="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold">T</div>
      <div class="min-w-0">
        <p class="text-xs font-semibold text-slate-900 truncate">TARCIN Admin</p>
        <p class="text-[11px] text-slate-500 truncate">ceo@tarcin.in</p>
      </div>
    </div>
  `;

  const headerEl = document.getElementById('app-header');
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="flex items-center justify-between w-full">
        <div class="flex items-center gap-3">
          <span class="text-sm font-bold text-slate-900">${pageTitle}</span>
        </div>
        <div class="flex items-center gap-3">
          <a href="/index.html" class="text-xs text-blue-600 font-medium hover:underline">Admin Home</a>
          <div class="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold">T</div>
        </div>
      </div>
    `;
  }
}
