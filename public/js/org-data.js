// Data Adapter matching GET /api/workforce/org-tree & POST /api/workforce/org-tree
window.OrgStore = {
  nodes: [
    { id: 'n1', name: 'QA Mentor', designation: 'Staff Member', role: 'STAFF', tier: 'Command', managerId: null, domain: 'Enterprise', presence: 'online', directCount: 2, teamCount: 4 },
    { id: 'n2', name: 'QA Mentor 2', designation: 'Staff Member', role: 'STAFF', tier: 'Command', managerId: null, domain: 'Enterprise', presence: 'online', directCount: 2, teamCount: 2 },
    { id: 'n3', name: 'vinay', designation: 'Staff Member', role: 'STAFF', tier: 'Command', managerId: null, domain: 'Engineering', presence: 'away', directCount: 1, teamCount: 4 },
    { id: 'n4', name: 'Muthu Kumar', designation: 'AI/ML', role: 'INTERN', tier: 'Division Leads', managerId: 'n1', domain: 'AI/ML', presence: 'online', directCount: 1, teamCount: 1 },
    { id: 'n5', name: 'QA Intern', designation: 'Web Development (Full Stack)', role: 'INTERN', tier: 'Contributors', managerId: 'n1', domain: 'Web Development', presence: 'online', directCount: 0, teamCount: 0 },
    { id: 'n6', name: 'QA Intern 2', designation: 'AI/ML', role: 'INTERN', tier: 'Contributors', managerId: 'n4', domain: 'AI/ML', presence: 'away', directCount: 0, teamCount: 0 },
    { id: 'n7', name: 'QA Intern 3', designation: 'Data Science', role: 'INTERN', tier: 'Supervisors', managerId: 'n2', domain: 'Data Science', presence: 'online', directCount: 0, teamCount: 0 },
    { id: 'n8', name: 'QA Intern 4', designation: 'Junior Security Engineer', role: 'STAFF', tier: 'Division Leads', managerId: 'n2', domain: 'Cybersecurity', presence: 'online', directCount: 0, teamCount: 0 },
    { id: 'n9', name: 'vinaykirithic', designation: 'Associate', role: 'STAFF', tier: 'Division Leads', managerId: 'n3', domain: 'Engineering', presence: 'online', directCount: 3, teamCount: 3 },
  ],
  unassigned: [
    { id: 'u1', name: 'QA HR', designation: 'HR Specialist', role: 'STAFF', domain: 'Operations' },
    { id: 'u2', name: 'Dummy Intern 1', designation: 'AI/ML Intern', role: 'INTERN', domain: 'AI/ML' },
    { id: 'u3', name: 'Dummy Intern 2', designation: 'Data Science Intern', role: 'INTERN', domain: 'Data Science' },
    { id: 'u4', name: 'Dummy Employee 1', designation: 'Core Specialist', role: 'STAFF', domain: 'Operations' },
    { id: 'u5', name: 'Dummy Employee 2', designation: 'Core Specialist', role: 'STAFF', domain: 'Operations' },
    { id: 'u6', name: 'Dummy Employee 3', designation: 'Core Specialist', role: 'STAFF', domain: 'Operations' },
  ],
  divisions: [],
  assignUnassigned(unassignedId, managerId) {
    const idx = this.unassigned.findIndex((u) => u.id === unassignedId);
    if (idx === -1) return;
    const [person] = this.unassigned.splice(idx, 1);
    this.nodes.push({
      id: person.id,
      name: person.name,
      designation: person.designation,
      role: person.role,
      tier: person.role === 'INTERN' ? 'Contributors' : 'Division Leads',
      managerId,
      domain: person.domain,
      presence: 'online',
      directCount: 0,
      teamCount: 0,
    });
    const mgr = this.nodes.find((n) => n.id === managerId);
    if (mgr) {
      mgr.directCount += 1;
      mgr.teamCount += 1;
    }
  },
  reassignManager(nodeId, newManagerId) {
    const node = this.nodes.find((n) => n.id === nodeId);
    if (!node || nodeId === newManagerId) return;
    node.managerId = newManagerId || null;
  },
};
