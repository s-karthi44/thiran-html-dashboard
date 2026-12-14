// Data adapter for Operational Calendar & Commitments (/workspace/calendar)
// Matches /api/workspace/calendar contract with multi-color semantic system

window.CalendarStore = {
  workingPolicy: {
    days: [
      { key: 'MON', label: 'MON', active: true, tag: 'Plan', color: 'emerald' },
      { key: 'TUE', label: 'TUE', active: true, tag: '', color: 'indigo' },
      { key: 'WED', label: 'WED', active: true, tag: '', color: 'indigo' },
      { key: 'THU', label: 'THU', active: true, tag: '', color: 'indigo' },
      { key: 'FRI', label: 'FRI', active: true, tag: 'Reflect', color: 'teal' },
      { key: 'SAT', label: 'SAT', active: true, tag: '', color: 'sky' },
      { key: 'SUN', label: 'SUN', active: false, tag: 'Off', color: 'rose' }
    ],
    hours: '09:30 – 18:30 (Asia/Kolkata)',
    operatingModel: 'Default Developmental Loop (WEEKLY)',
    cadence: 'Plan MON · Reflect FRI',
    decemberStats: { working: 26, off: 4, holiday: 1, total: 31 }
  },

  semanticColors: {
    holiday: {
      label: 'Holidays & Events',
      hex: '#F43F5E',
      bg: '#FFF1F2',
      border: '#FECDD3',
      text: '#BE123C',
      pill: 'bg-rose-50 text-rose-700 border-rose-200',
      dot: 'bg-rose-500'
    },
    task: {
      label: 'Tasks',
      hex: '#2563EB',
      bg: '#EFF6FF',
      border: '#BFDBFE',
      text: '#1D4ED8',
      pill: 'bg-blue-50 text-blue-700 border-blue-200',
      dot: 'bg-blue-600'
    },
    milestone: {
      label: 'Milestones',
      hex: '#7C3AED',
      bg: '#F5F3FF',
      border: '#DDD6FE',
      text: '#6D28D9',
      pill: 'bg-violet-50 text-violet-700 border-violet-200',
      dot: 'bg-violet-600'
    },
    leave: {
      label: 'Leaves & Cover',
      hex: '#D946EF',
      bg: '#FDF4FF',
      border: '#F5D0FE',
      text: '#A21CAF',
      pill: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
      dot: 'bg-fuchsia-500'
    },
    meeting: {
      label: 'Meetings & 1:1',
      hex: '#F59E0B',
      bg: '#FFFBEB',
      border: '#FDE68A',
      text: '#B45309',
      pill: 'bg-amber-50 text-amber-700 border-amber-200',
      dot: 'bg-amber-500'
    },
    review: {
      label: 'Reviews',
      hex: '#06B6D4',
      bg: '#ECFEFF',
      border: '#A5F3FC',
      text: '#0E7490',
      pill: 'bg-cyan-50 text-cyan-700 border-cyan-200',
      dot: 'bg-cyan-500'
    },
    recurring: {
      label: 'Recurring',
      hex: '#0D9488',
      bg: '#F0FDFA',
      border: '#99F6E4',
      text: '#0F766E',
      pill: 'bg-teal-50 text-teal-700 border-teal-200',
      dot: 'bg-teal-600'
    }
  },

  events: [
    {
      id: 'evt-holiday-xmas',
      title: 'Christmas Day',
      category: 'holiday',
      categoryLabel: 'Holiday',
      date: '2026-12-25',
      scope: 'all',
      subtitle: 'Statutory Public Holiday',
      assignee: 'ORG',
      initials: 'ORG',
      notes: 'Company-wide statutory public holiday. All scheduled deliverables pause.'
    },
    {
      id: 'evt-team-eod',
      title: 'EOD Sprint Review',
      category: 'review',
      categoryLabel: 'Review',
      date: '2026-12-11',
      scope: 'team',
      subtitle: 'QA Mentor · Weekly Cohort Sync',
      assignee: 'QA Mentor',
      initials: 'QM',
      notes: 'Weekly EOD sprint review and blocker triage.'
    },
    {
      id: 'evt-team-task45',
      title: 'Dummy Task 45',
      category: 'task',
      categoryLabel: 'Task Deadline',
      date: '2026-12-18',
      scope: 'team',
      subtitle: 'Muthu Kumar · QA Test Project',
      assignee: 'Muthu Kumar',
      initials: 'MK',
      notes: 'Deliverable due for QA Test Project sprint.'
    },
    {
      id: 'evt-team-qa-cp',
      title: 'QA Cohort Checkpoint',
      category: 'milestone',
      categoryLabel: 'Milestone',
      date: '2026-12-22',
      scope: 'team',
      subtitle: 'QA Mentor 2 · Milestone Gate',
      assignee: 'QA Mentor 2',
      initials: 'Q2',
      notes: 'Mid-month cohort evaluation checkpoint.'
    },
    {
      id: 'evt-team-crud',
      title: '[TEST] CRUD Task',
      category: 'task',
      categoryLabel: 'Task Deadline',
      date: '2026-12-28',
      scope: 'team',
      subtitle: 'jeeva · Core Specialist',
      assignee: 'jeeva',
      initials: 'JV',
      notes: 'API & UI CRUD verification deliverable.'
    }
  ],

  ganttTracks: [
    {
      name: 'QA Test Project',
      owner: 'Muthu Kumar · jeeva',
      startDay: 3,
      endDay: 28,
      gradient: 'from-blue-600 to-indigo-600',
      badge: 'bg-blue-50 text-blue-700 border-blue-200',
      milestones: [18, 28]
    },
    {
      name: 'Intern Mentorship & EOD Loop',
      owner: 'QA Mentor · QA Mentor 2',
      startDay: 1,
      endDay: 24,
      gradient: 'from-teal-500 to-emerald-500',
      badge: 'bg-teal-50 text-teal-700 border-teal-200',
      milestones: [11, 22]
    },
    {
      name: 'Executive Weekly Briefs',
      owner: 'TARCIN Admin',
      startDay: 7,
      endDay: 30,
      gradient: 'from-violet-600 to-fuchsia-600',
      badge: 'bg-violet-50 text-violet-700 border-violet-200',
      milestones: [14, 21]
    }
  ],

  addEvent(evt) {
    const newEvt = {
      id: 'evt-' + Date.now(),
      title: evt.title,
      category: evt.category,
      categoryLabel: this.semanticColors[evt.category]?.label || 'Event',
      date: evt.date,
      scope: evt.scope || 'all',
      subtitle: evt.notes || 'Scheduled Operational Event',
      assignee: 'TARCIN Admin',
      initials: 'TA',
      notes: evt.notes || ''
    };
    this.events.push(newEvt);
    return newEvt;
  }
};
