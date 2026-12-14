// Data Adapter for GET /api/people, POST /api/people, PATCH /api/people/[id]
window.DirectoryStore = {
  mentorsList: ['QA Mentor', 'QA Mentor 2', 'Muthu Kumar', 'vinay', 'jeeva'],
  people: [
    { id: 'p1', name: '[QA-DEEP] Test User', email: 'qa.deep.test@tarcin.in', role: 'Associate Software Engineer', category: 'EMPLOYEE', isMentor: false, domain: 'Web Development (Full Stack)', mentor: '—', status: 'Invite pending', joined: '11 Dec 2026', tasks: 0 },
    { id: 'p2', name: '[QA-DEEP] Intern Beta', email: 'qa.deep.beta.1211@example.com', role: 'Intern', category: 'INTERN', isMentor: false, domain: 'Web Development (Full Stack)', mentor: 'No mentor · assign', status: 'Invite pending', joined: '11 Dec 2026', tasks: 1 },
    { id: 'p3', name: '[QA-DEEP] Intern Alpha', email: 'qa.deep.intern.1211@example.com', role: 'Full-Time Employee', category: 'EMPLOYEE', isMentor: false, domain: 'Web Development (Full Stack)', mentor: '—', status: 'Invite pending', joined: '11 Dec 2026', tasks: 2 },
    { id: 'p4', name: 'Dummy Intern 3', email: 'dummy.intern3@tarcin.in', role: 'Intern', category: 'INTERN', isMentor: false, domain: '—', mentor: 'No mentor · assign', status: 'Invite pending', joined: '11 Dec 2026', tasks: 0 },
    { id: 'p5', name: 'Dummy Intern 2', email: 'dummy.intern2@tarcin.in', role: 'Intern', category: 'INTERN', isMentor: false, domain: '—', mentor: 'No mentor · assign', status: 'Invite pending', joined: '11 Dec 2026', tasks: 0 },
    { id: 'p6', name: 'Dummy Intern 1', email: 'dummy.intern1@tarcin.in', role: 'Intern', category: 'INTERN', isMentor: false, domain: '—', mentor: 'Muthu Kumar', status: 'Invite pending', joined: '11 Dec 2026', tasks: 1 },
    { id: 'p7', name: 'Dummy Employee 3', email: 'dummy.emp3@tarcin.in', role: 'Employee', category: 'EMPLOYEE', isMentor: false, domain: '—', mentor: '—', status: 'Invite pending', joined: '11 Dec 2026', tasks: 6 },
    { id: 'p8', name: 'Dummy Employee 2', email: 'dummy.emp2@tarcin.in', role: 'Employee', category: 'EMPLOYEE', isMentor: false, domain: '—', mentor: '—', status: 'Invite pending', joined: '11 Dec 2026', tasks: 6 },
    { id: 'p9', name: 'Dummy Employee 1', email: 'dummy.emp1@tarcin.in', role: 'Employee', category: 'EMPLOYEE', isMentor: false, domain: 'Operations', mentor: '—', status: 'Active', joined: '09 Dec 2026', tasks: 6 },
    { id: 'p10', name: 'jeeva', email: 'jj4068358@gmail.com', role: 'Core Specialist', category: 'EMPLOYEE', isMentor: true, domain: 'Engineering', mentor: '—', status: 'Active', joined: '08 Dec 2026', tasks: 9 },
    { id: 'p11', name: 'QA Mentor', email: 'qa.mentor@tarcin.in', role: 'Mentor', category: 'MENTOR', isMentor: true, domain: 'Enterprise', mentor: '—', status: 'Active', joined: '09 Dec 2026', tasks: 4 },
    { id: 'p12', name: 'QA Mentor 2', email: 'qa.mentor2@tarcin.in', role: 'Mentor', category: 'MENTOR', isMentor: true, domain: 'Enterprise', mentor: '—', status: 'Active', joined: '09 Dec 2026', tasks: 2 },
    { id: 'p13', name: 'vinay', email: 'vinaykirithic581@gmail.com', role: 'Staff Member', category: 'EMPLOYEE', isMentor: true, domain: 'Engineering', mentor: '—', status: 'Active', joined: '01 Dec 2026', tasks: 5 },
    { id: 'p14', name: 'vinaykirithic', email: 'vinaykirithickumaran@gmail.com', role: 'Associate', category: 'EMPLOYEE', isMentor: true, domain: 'Engineering', mentor: 'vinay', status: 'Active', joined: '02 Dec 2026', tasks: 5 },
    { id: 'p15', name: 'Muthu Kumar', email: 'ramh8793@gmail.com', role: 'Intern', category: 'INTERN', isMentor: true, domain: 'AI/ML', mentor: 'QA Mentor', status: 'Active', joined: '08 Dec 2026', tasks: 3 },
    { id: 'p16', name: 'Karthikeyan S', email: 'karthishai37@gmail.com', role: 'Intern', category: 'INTERN', isMentor: false, domain: 'AI/ML', mentor: 'Mohamed Arsath S', status: 'Active', joined: '08 Dec 2026', tasks: 4 },
    { id: 'p17', name: 'QA Intern', email: 'qa.intern@tarcin.in', role: 'Intern', category: 'INTERN', isMentor: false, domain: 'Web Development (Full Stack)', mentor: 'QA Mentor', status: 'Active', joined: '09 Dec 2026', tasks: 2 },
    { id: 'p18', name: 'QA Intern 3', email: 'qa.intern3@tarcin.in', role: 'Intern', category: 'INTERN', isMentor: false, domain: 'Data Science', mentor: 'QA Mentor 2', status: 'Active', joined: '09 Dec 2026', tasks: 1 },
    { id: 'p19', name: 'QA Intern 4', email: 'qa.intern4@tarcin.in', role: 'Junior Security Engineer', category: 'EMPLOYEE', isMentor: false, domain: 'Cybersecurity', mentor: 'QA Mentor 2', status: 'Active', joined: '09 Dec 2026', tasks: 2 },
    { id: 'p20', name: 'QA HR', email: 'qa.hr@tarcin.in', role: 'HR Specialist', category: 'EMPLOYEE', isMentor: false, domain: 'Operations', mentor: '—', status: 'Active', joined: '09 Dec 2026', tasks: 3 },
    { id: 'p21', name: 'TARCIN Admin', email: 'ceo@tarcin.in', role: 'Admin', category: 'EMPLOYEE', isMentor: true, domain: 'Executive', mentor: '—', status: 'Active', joined: '01 Nov 2026', tasks: 1 },
    { id: 'p22', name: 'Arun Kumar', email: 'arun.k@tarcin.in', role: 'Backend Engineer', category: 'EMPLOYEE', isMentor: true, domain: 'Engineering', mentor: '—', status: 'Active', joined: '05 Dec 2026', tasks: 5 },
    { id: 'p23', name: 'Divya R', email: 'divya.r@tarcin.in', role: 'UI/UX Lead', category: 'MENTOR', isMentor: true, domain: 'Design', mentor: '—', status: 'Active', joined: '05 Dec 2026', tasks: 3 },
    { id: 'p24', name: 'Surya P', email: 'surya.p@tarcin.in', role: 'QA Lead', category: 'MENTOR', isMentor: false, domain: 'Quality', mentor: '—', status: 'Active', joined: '06 Dec 2026', tasks: 4 },
    { id: 'p25', name: 'Rahul V', email: 'rahul.v@tarcin.in', role: 'DevOps Lead', category: 'MENTOR', isMentor: false, domain: 'Infrastructure', mentor: '—', status: 'Active', joined: '06 Dec 2026', tasks: 5 },
  ],
  assignMentor(personId, mentorName) {
    const p = this.people.find((x) => x.id === personId);
    if (p) p.mentor = mentorName;
  },
  addPerson({ name, email, role, category, domain }) {
    this.people.unshift({
      id: `p-${Date.now()}`,
      name,
      email,
      role,
      category: category || 'INTERN',
      isMentor: category === 'MENTOR',
      domain: domain || 'Web Development (Full Stack)',
      mentor: category === 'INTERN' ? 'No mentor · assign' : '—',
      status: 'Invite pending',
      joined: '14 Dec 2026',
      tasks: 0,
    });
  },
};
