// Data adapter for Executive Tasks & Delegation (/ceo/tasks)
// Matches GET /api/tasks, POST /api/tasks, PATCH /api/tasks/[id]

window.TasksStore = (function () {
  const assignees = [
    { name: 'jeeva', role: 'MENTOR', cadre: 'staff', initials: 'JV' },
    { name: 'Muthu Kumar', role: 'INTERN', cadre: 'intern', initials: 'MK' },
    { name: 'QA Mentor', role: 'MENTOR', cadre: 'staff', initials: 'QM' },
    { name: 'QA Mentor 2', role: 'MENTOR', cadre: 'staff', initials: 'Q2' },
    { name: 'vinaykirithic', role: 'ASSOCIATE', cadre: 'staff', initials: 'VK' },
    { name: 'QA Intern 3', role: 'INTERN', cadre: 'intern', initials: 'Q3' },
    { name: 'QA Intern 4', role: 'INTERN', cadre: 'intern', initials: 'Q4' },
    { name: 'Dummy Employee 1', role: 'EMPLOYEE', cadre: 'staff', initials: 'D1' }
  ];

  const dueBuckets = [
    { label: '18 Dec', windowKey: '18 Dec', count: 6 },
    { label: '22 Dec', windowKey: '22 Dec', count: 14 },
    { label: '28 Dec', windowKey: '28 Dec', count: 28 },
    { label: 'Jan+', windowKey: 'Jan+', count: 20 }
  ];

  const tasks = [];
  // Generate 68 realistic tasks: 62 todo, 6 in_progress; 39 staff, 29 intern; 18 HIGH, 34 MEDIUM, 16 NORMAL
  for (let i = 1; i <= 68; i++) {
    const isInProgress = i <= 6;
    const isStaff = i <= 39;
    const pool = assignees.filter(a => a.cadre === (isStaff ? 'staff' : 'intern'));
    const person = pool[(i - 1) % pool.length];
    const priority = i <= 18 ? 'HIGH' : i <= 52 ? 'MEDIUM' : 'NORMAL';
    const dueDate = i <= 6 ? '18 Dec' : i <= 20 ? '22 Dec' : i <= 48 ? '28 Dec' : 'Jan+';

    let title = `Deliverable #${i}: Operational Module Verification`;
    if (i === 1) title = '[TEST] CRUD Task';
    else if (i === 2) title = 'Dummy Task 45: Operational Deliverable';
    else if (i === 3) title = 'API Auth & Role Scope Regression';
    else if (i === 4) title = 'Cohort EOD Telemetry Sync';

    tasks.push({
      id: `TSK-${String(i).padStart(3, '0')}`,
      title,
      project: 'QA Test Project',
      priority,
      status: isInProgress ? 'in_progress' : 'todo',
      assigneeName: person.name,
      assigneeRole: person.role,
      cadre: person.cadre,
      initials: person.initials,
      dueDate,
      progress: isInProgress ? 55 : 0,
      description: `Execute end-to-end verification and sign-off for ${title} under QA Test Project.`,
      checklist: [
        { id: `c-${i}-1`, text: 'Review acceptance criteria & scope', done: isInProgress },
        { id: `c-${i}-2`, text: 'Complete implementation & unit checks', done: isInProgress },
        { id: `c-${i}-3`, text: 'Submit evidence for executive sign-off', done: false }
      ],
      notes: []
    });
  }

  return {
    assignees,
    dueBuckets,
    tasks,
    addTask(payload) {
      const person = assignees.find(a => a.name === payload.assigneeName) || assignees[0];
      const newTask = {
        id: `TSK-${String(this.tasks.length + 1).padStart(3, '0')}`,
        title: payload.title,
        project: payload.project || 'QA Test Project',
        priority: payload.priority || 'HIGH',
        status: 'todo',
        assigneeName: person.name,
        assigneeRole: person.role,
        cadre: person.cadre,
        initials: person.initials,
        dueDate: payload.dueDate || '22 Dec',
        progress: 0,
        description: payload.notes || 'Delegated directly from Executive Tasks & Delegation.',
        checklist: [
          { id: 'c-new-1', text: 'Acknowledge delegation', done: false },
          { id: 'c-new-2', text: 'Deliver & submit for review', done: false }
        ],
        notes: []
      };
      this.tasks.unshift(newTask);
      return newTask;
    },
    updateStatus(taskId, newStatus) {
      const t = this.tasks.find(x => x.id === taskId);
      if (!t) return;
      t.status = newStatus;
      if (newStatus === 'approved') t.progress = 100;
      else if (newStatus === 'in_progress' && t.progress === 0) t.progress = 55;
    },
    toggleChecklist(taskId, checkId) {
      const t = this.tasks.find(x => x.id === taskId);
      if (!t) return;
      const item = t.checklist.find(c => c.id === checkId);
      if (item) item.done = !item.done;
      const doneCount = t.checklist.filter(c => c.done).length;
      t.progress = t.checklist.length ? Math.round((doneCount / t.checklist.length) * 100) : 0;
    },
    reassign(taskId, newName) {
      const t = this.tasks.find(x => x.id === taskId);
      const person = assignees.find(a => a.name === newName);
      if (t && person) {
        t.assigneeName = person.name;
        t.assigneeRole = person.role;
        t.cadre = person.cadre;
        t.initials = person.initials;
      }
    },
    addNote(taskId, text) {
      const t = this.tasks.find(x => x.id === taskId);
      if (t && text.trim()) {
        t.notes.unshift({ author: 'TARCIN Admin', text: text.trim(), time: 'Just now' });
      }
    }
  };
})();
