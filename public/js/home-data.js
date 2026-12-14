// Data adapter for Admin Home (/admin / public/index.html)
// Matches GET /api/admin/home contract

window.HomeStore = {
  readinessScore: 82,
  peopleInScope: {
    total: 19,
    interns: 8,
    staff: 11,
    activePct: 100,
    sparkline: [14, 15, 16, 17, 18, 19, 19]
  },
  applications: {
    total: 8,
    approved: 8,
    pending: 0,
    rejected: 0
  },
  decisionsWaiting: {
    total: 3,
    applications: 0,
    approvals: 3,
    sparkline: [6, 5, 4, 5, 3, 4, 3]
  },
  systemIssues: {
    last24h: 52,
    total90d: 302,
    actionItems: 59,
    sparkline: [18, 24, 15, 31, 22, 38, 52]
  },
  alertTrend: {
    '7D': {
      labels: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'TODAY'],
      alerts: [18, 22, 16, 29, 24, 36, 52],
      resolutionPct: [98, 97, 99, 97, 98, 97, 96]
    },
    '90D': {
      labels: ['W39', 'W41', 'W43', 'W45', 'W47', 'W49', 'W51'],
      alerts: [28, 34, 41, 25, 39, 44, 52],
      resolutionPct: [95, 96, 94, 97, 96, 97, 96]
    }
  },
  attentionClusters: [
    {
      id: 'err-1',
      title: 'Application error · 1,826 occurrences',
      lastSeen: 'Last seen 14 Dec 2026, 10:19 am',
      severity: 'high',
      resolved: false
    },
    {
      id: 'err-2',
      title: 'Application error · 1,766 occurrences',
      lastSeen: 'Last seen 14 Dec 2026, 10:19 am',
      severity: 'medium',
      resolved: false
    }
  ],
  domainCoverage: {
    unassignedInterns: [
      { id: 'u1', name: 'Dummy Intern 1' },
      { id: 'u2', name: 'Dummy Intern 2' },
      { id: 'u3', name: 'Dummy Intern 3' }
    ],
    domains: [
      { name: 'AI / ML', interns: 2, mentors: 1, ratio: '2:1', pct: 100 },
      { name: 'Web Development', interns: 2, mentors: 1, ratio: '2:1', pct: 100 },
      { name: 'Data Science', interns: 1, mentors: 1, ratio: '1:1', pct: 60 }
    ]
  },
  recentActivity: [
    {
      id: 'act-1',
      title: 'user preferred name updated',
      actor: 'vinaykirithic',
      role: 'MENTOR',
      category: 'user',
      timestamp: '14 Dec 2026, 10:32 am'
    },
    {
      id: 'act-2',
      title: 'operational nudge checkin',
      actor: 'Automation',
      role: 'SYSTEM',
      category: 'workforce',
      timestamp: '14 Dec 2026, 10:15 am'
    },
    {
      id: 'act-3',
      title: 'weekly executive brief queued',
      actor: 'System Scheduler',
      role: 'SYSTEM',
      category: 'system',
      timestamp: '14 Dec 2026, 09:30 am'
    }
  ]
};
