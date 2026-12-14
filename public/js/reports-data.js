// Data Adapter for /api/reports, /api/ceo/ai-insights, /api/hr/ops-summary, /api/hr/sla
window.ReportsStore = {
  briefGenerated: false,
  rubricPreview: false,
  archive: [
    { id: 'REP-101', type: 'CEO_STRATEGIC_WEEKLY_BRIEF', cycle: '2026-W51', owner: 'Chief Executive Officer', status: 'SENT', payload: { health: 100, workforce: 18, slaFlags: 7 } },
    { id: 'REP-102', type: 'MENTOR_DIGEST', cycle: '2026-W50', owner: 'Muthu Kumar', status: 'DRAFT', payload: { mentees: 2, eodCadence: '100%' } },
    { id: 'REP-103', type: 'MENTOR_DIGEST', cycle: '2026-W50', owner: 'jeeva', status: 'DRAFT', payload: { mentees: 2, activeTasks: 9 } },
    { id: 'REP-104', type: 'MENTOR_DIGEST', cycle: '2026-W50', owner: '[QA-DEEP] Test User', status: 'DRAFT', payload: { mentees: 0, status: 'Active' } },
    { id: 'REP-105', type: 'MENTOR_DIGEST', cycle: '2026-W50', owner: 'QA Intern 4', status: 'DRAFT', payload: { role: 'Junior Security Engineer' } },
  ],
  overdueCerts: [
    { id: 'CERT-1', name: 'vinaykirithic', domain: 'Engineering', issued: false },
    { id: 'CERT-2', name: 'QA Intern 4', domain: 'Cybersecurity', issued: false },
    { id: 'CERT-3', name: '[QA-DEEP] Intern Alpha', domain: 'Web Development', issued: false },
    { id: 'CERT-4', name: '[QA-DEEP] Test User', domain: 'Engineering', issued: false },
  ],
  idleMentors: [
    { id: 'IM-1', name: 'QA Mentor', detail: '0 tasks assigned in last 7 days', nudged: false },
    { id: 'IM-2', name: 'QA Mentor 2', detail: '0 tasks assigned in last 7 days', nudged: false },
    { id: 'IM-3', name: 'Muthu Kumar', detail: '0 tasks assigned in last 7 days', nudged: false },
  ],
  mentorWorkload: [
    { name: 'QA Mentor', active: 4 },
    { name: 'QA Mentor 2', active: 2 },
    { name: 'jeeva', active: 2 },
    { name: 'vinay', active: 1 },
    { name: 'Muthu Kumar', active: 1 },
  ],
  hodColleges: [
    { id: 'COL-1', name: 'SRM Madurai College For Engineering And Technology', depts: 1, interns: 2, sent: false },
  ],
  dailyLogs: [
    { id: 'DL-1', name: 'Muthu Kumar', role: 'INTERN', date: '11 Dec 2026', status: 'EOD Submitted', done: '2/2 done', items: ['Done Dummy Task 25: Operational Deliverable', 'Done Dummy Task 45: Operational Deliverable'] },
  ],
};
