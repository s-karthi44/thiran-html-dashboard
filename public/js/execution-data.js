// Data Adapter for GET /api/workspace/org-execution & POST /api/tasks
window.ExecutionStore = {
  velocity14d: [
    { date: '12-01', closed: 0 }, { date: '12-02', closed: 0 }, { date: '12-03', closed: 0 },
    { date: '12-04', closed: 0 }, { date: '12-05', closed: 0 }, { date: '12-06', closed: 0 },
    { date: '12-07', closed: 0 }, { date: '12-08', closed: 0 }, { date: '12-09', closed: 0 },
    { date: '12-10', closed: 0 }, { date: '12-11', closed: 4 }, { date: '12-12', closed: 0 },
    { date: '12-13', closed: 0 }, { date: '12-14', closed: 0 },
  ],
  contributors: [
    { id: 'c1', name: 'jeeva', cadre: 'Employee', capacity: 'Overloaded', openLoad: 9, availability: 'In schedule', skills: ['React', 'Python'], project: 'QA Test Project' },
    { id: 'c2', name: 'Dummy Employee 1', cadre: 'Employee', capacity: 'Overloaded', openLoad: 6, availability: 'In schedule', skills: ['MERN Stack', 'Javascript'], project: 'QA Test Project' },
    { id: 'c3', name: 'Dummy Employee 2', cadre: 'Employee', capacity: 'Overloaded', openLoad: 6, availability: 'In schedule', skills: ['Java', 'Python'], project: 'QA Test Project' },
    { id: 'c4', name: 'Dummy Employee 3', cadre: 'Employee', capacity: 'Overloaded', openLoad: 6, availability: 'In schedule', skills: ['React', 'mernstack'], project: 'QA Test Project' },
    { id: 'c5', name: 'vinay', cadre: 'Employee', capacity: 'Overloaded', openLoad: 5, availability: 'In schedule', skills: ['React', 'Javascript'], project: 'QA Test Project' },
    { id: 'c6', name: 'vinaykirithic', cadre: 'Employee', capacity: 'Overloaded', openLoad: 5, availability: 'In schedule', skills: ['Python', 'Java'], project: 'QA Test Project' },
    { id: 'c7', name: 'Arun Kumar', cadre: 'Employee', capacity: 'Overloaded', openLoad: 5, availability: 'In schedule', skills: ['MERN Stack'], project: 'QA Test Project' },
    { id: 'c8', name: 'Surya P', cadre: 'Employee', capacity: 'Overloaded', openLoad: 5, availability: 'In schedule', skills: ['Javascript'], project: 'QA Test Project' },
    { id: 'c9', name: 'Rahul V', cadre: 'Employee', capacity: 'Overloaded', openLoad: 5, availability: 'In schedule', skills: ['Python'], project: 'QA Test Project' },
    { id: 'c10', name: 'Karthikeyan S', cadre: 'Intern', capacity: 'Available', openLoad: 1, availability: 'In schedule', skills: ['React', 'Python'], project: 'QA Test Project' },
    { id: 'c11', name: 'Muthu Kumar', cadre: 'Intern', capacity: 'Available', openLoad: 1, availability: 'In schedule', skills: ['Python'], project: 'QA Test Project' },
    { id: 'c12', name: 'Monisha S', cadre: 'Intern', capacity: 'Available', openLoad: 0, availability: 'In schedule', skills: ['Python', 'Java'], project: '—' },
    { id: 'c13', name: 'Sahana S', cadre: 'Intern', capacity: 'Available', openLoad: 0, availability: 'In schedule', skills: ['React'], project: '—' },
    { id: 'c14', name: 'P.I. Pavithra', cadre: 'Intern', capacity: 'Available', openLoad: 0, availability: 'In schedule', skills: ['Java'], project: '—' },
    { id: 'c15', name: 'QA Intern', cadre: 'Intern', capacity: 'Available', openLoad: 0, availability: 'In schedule', skills: ['MERN Stack'], project: '—' },
    { id: 'c16', name: 'QA Intern 2', cadre: 'Intern', capacity: 'Available', openLoad: 0, availability: 'In schedule', skills: ['Python'], project: '—' },
    { id: 'c17', name: 'QA Intern 3', cadre: 'Intern', capacity: 'Available', openLoad: 0, availability: 'In schedule', skills: ['Javascript'], project: '—' },
    { id: 'c18', name: 'QA Mentor', cadre: 'Mentor', capacity: 'Available', openLoad: 0, availability: 'In schedule', skills: ['React', 'MERN Stack'], project: '—' },
  ],
  assignWork(id, taskTitle) {
    const c = this.contributors.find((x) => x.id === id);
    if (!c) return;
    c.openLoad += 1;
    c.capacity = c.openLoad >= 5 ? 'Overloaded' : c.openLoad >= 3 ? 'Heavy' : 'Available';
    c.project = taskTitle || c.project;
  },
};
