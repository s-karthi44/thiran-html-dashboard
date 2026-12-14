// Data Adapter for /api/workspace/departments & delegations
window.DeptStore = {
  sampleMode: false,
  people: ['Muthu Kumar', 'QA Mentor', 'QA Mentor 2', 'QA HR', 'Karthikeyan S', 'jeeva'],
  departments: [],
  positions: [],
  links: [],
  delegations: [
    { id: 'd1', person: 'Muthu Kumar', permission: 'Review attendance', scope: 'everywhere', ends: '11 Mar 2027', daysLeft: 87 },
    { id: 'd2', person: 'Muthu Kumar', permission: 'Review worklogs', scope: 'everywhere', ends: '11 Mar 2027', daysLeft: 87 },
    { id: 'd3', person: 'Muthu Kumar', permission: 'Assign tasks', scope: 'everywhere', ends: '11 Mar 2027', daysLeft: 87 },
    { id: 'd4', person: 'Muthu Kumar', permission: 'Mentor interns', scope: 'everywhere', ends: '11 Mar 2027', daysLeft: 87 },
  ],
  toggleSample() {
    this.sampleMode = !this.sampleMode;
    if (this.sampleMode && this.departments.length === 0) {
      this.departments = [
        { id: 'u1', name: 'AI & Machine Learning', head: 'QA Mentor', targetSeats: 6, filled: 4, color: '#2563eb' },
        { id: 'u2', name: 'Cybersecurity Pod', head: 'QA Mentor 2', targetSeats: 4, filled: 2, color: '#0d9488' },
      ];
      this.positions = [
        { id: 'p1', title: 'AI/ML Intern', dept: 'AI & Machine Learning', status: 'Filled', member: 'Karthikeyan S' },
        { id: 'p2', title: 'Security Analyst', dept: 'Cybersecurity Pod', status: 'Open', member: null },
      ];
    } else if (!this.sampleMode) {
      this.departments = [];
      this.positions = [];
    }
  },
};
