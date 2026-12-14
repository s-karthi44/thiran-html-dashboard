// Data Adapter for /api/workforce/org-tree & /api/workspace/assignment-candidates
window.AssignmentsStore = {
  nodes: [
    { id: 'n1', name: 'QA Mentor', role: 'STAFF', designation: 'Staff Member', tier: 'Command', managerId: null, domain: 'Enterprise', podLead: true, staffCount: 1, internCount: 3 },
    { id: 'n2', name: 'QA Mentor 2', role: 'STAFF', designation: 'Staff Member', tier: 'Command', managerId: null, domain: 'Enterprise', podLead: true, staffCount: 1, internCount: 1 },
    { id: 'n3', name: 'vinay', role: 'STAFF', designation: 'Staff Member', tier: 'Command', managerId: null, domain: 'Engineering', podLead: true, staffCount: 2, internCount: 2 },
    { id: 'n4', name: 'Muthu Kumar', role: 'INTERN', designation: 'AI/ML', tier: 'Division Leads', managerId: 'n1', domain: 'AI/ML', podLead: false, staffCount: 0, internCount: 2 },
    { id: 'n5', name: 'QA Intern', role: 'INTERN', designation: 'Web Development (Full Stack)', tier: 'Contributors', managerId: 'n1', domain: 'Web Development', podLead: false, staffCount: 0, internCount: 0 },
    { id: 'n6', name: 'QA Intern 2', role: 'INTERN', designation: 'AI/ML', tier: 'Contributors', managerId: 'n4', domain: 'AI/ML', podLead: false, staffCount: 0, internCount: 0 },
    { id: 'n7', name: 'QA Intern 3', role: 'INTERN', designation: 'Data Science', tier: 'Supervisors', managerId: 'n2', domain: 'Data Science', podLead: false, staffCount: 0, internCount: 0 },
    { id: 'n8', name: 'QA Intern 4', role: 'STAFF', designation: 'Junior Security Engineer', tier: 'Division Leads', managerId: 'n2', domain: 'Cybersecurity', podLead: false, staffCount: 0, internCount: 0 },
    { id: 'n9', name: 'vinaykirithic', role: 'STAFF', designation: 'Associate', tier: 'Division Leads', managerId: 'n3', domain: 'Engineering', podLead: false, staffCount: 1, internCount: 2 },
  ],
  unassigned: [
    { id: 'u1', name: 'QA HR', role: 'STAFF', designation: 'HR Specialist', domain: 'Operations' },
    { id: 'u2', name: 'Dummy Intern 1', role: 'INTERN', designation: 'AI/ML Intern', domain: 'AI/ML' },
    { id: 'u3', name: 'Dummy Intern 2', role: 'INTERN', designation: 'Data Science Intern', domain: 'Data Science' },
    { id: 'u4', name: 'Dummy Employee 1', role: 'STAFF', designation: 'Core Specialist', domain: 'Operations' },
    { id: 'u5', name: 'Dummy Employee 2', role: 'STAFF', designation: 'Core Specialist', domain: 'Operations' },
    { id: 'u6', name: 'Dummy Employee 3', role: 'STAFF', designation: 'Core Specialist', domain: 'Operations' },
  ],
  togglePodLead(id) {
    const n = this.nodes.find((x) => x.id === id);
    if (n) n.podLead = !n.podLead;
  },
  assignUnassigned(uId, managerId) {
    const idx = this.unassigned.findIndex((u) => u.id === uId);
    if (idx === -1) return;
    const [person] = this.unassigned.splice(idx, 1);
    this.nodes.push({
      id: person.id,
      name: person.name,
      role: person.role,
      designation: person.designation,
      tier: person.role === 'INTERN' ? 'Contributors' : 'Division Leads',
      managerId,
      domain: person.domain,
      podLead: false,
      staffCount: 0,
      internCount: 0,
    });
    const mgr = this.nodes.find((n) => n.id === managerId);
    if (mgr) {
      if (person.role === 'STAFF') mgr.staffCount += 1;
      else mgr.internCount += 1;
    }
  },
};
