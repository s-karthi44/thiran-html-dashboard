// Data Adapter for GET /api/ceo/decisions & POST /api/ceo/decisions/[id]/resolve
window.DecisionsStore = {
  items: [
    {
      id: 'DEC-101',
      title: 'IDLE MENTOR REVIEW: QA Mentor 2',
      person: 'QA Mentor 2',
      email: 'qa.mentor2@tarcin.in',
      role: 'MENTOR',
      category: 'ESCALATION',
      severity: 'HIGH',
      pendingDays: 4,
      assignedInternsCount: 2,
      tasksDelegated7d: 0,
      affectedInterns: ['QA Intern 3 · Data Science', 'QA Intern 4 · Junior Security Engineer'],
      notes: 'Mentor QA Mentor 2 has active assigned interns but has assigned 0 tasks in the last 7 days.',
      status: 'PENDING',
    },
    {
      id: 'DEC-102',
      title: 'IDLE MENTOR REVIEW: QA Mentor',
      person: 'QA Mentor',
      email: 'qa.mentor@tarcin.in',
      role: 'MENTOR',
      category: 'ESCALATION',
      severity: 'HIGH',
      pendingDays: 4,
      assignedInternsCount: 2,
      tasksDelegated7d: 0,
      affectedInterns: ['Muthu Kumar · AI/ML', 'QA Intern · Web Development'],
      notes: 'Mentor QA Mentor has active assigned interns but has assigned 0 tasks in the last 7 days.',
      status: 'PENDING',
    },
    {
      id: 'DEC-103',
      title: 'IDLE MENTOR REVIEW: Muthu Kumar',
      person: 'Muthu Kumar',
      email: 'ramh8793@gmail.com',
      role: 'MENTOR',
      category: 'ESCALATION',
      severity: 'HIGH',
      pendingDays: 4,
      assignedInternsCount: 1,
      tasksDelegated7d: 0,
      affectedInterns: ['Dummy Intern 1 · AI/ML'],
      notes: 'Mentor Muthu Kumar has active assigned interns but has assigned 0 tasks in the last 7 days.',
      status: 'PENDING',
    },
  ],
  resolveDecision(id, actionLabel) {
    const item = this.items.find((x) => x.id === id);
    if (item) {
      item.status = actionLabel || 'RESOLVED';
    }
  },
};
