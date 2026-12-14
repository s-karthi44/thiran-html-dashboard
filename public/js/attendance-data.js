// Data adapter for Attendance (/attendance / public/attendance.html)
// Matches GET /api/attendance and POST /api/attendance/mark

window.AttendanceStore = {
  days14: [
    { key: '2026-12-01', label: 'T 1', weekend: false, today: false },
    { key: '2026-12-02', label: 'W 2', weekend: false, today: false },
    { key: '2026-12-03', label: 'T 3', weekend: false, today: false },
    { key: '2026-12-04', label: 'F 4', weekend: false, today: false },
    { key: '2026-12-05', label: 'S 5', weekend: true, today: false },
    { key: '2026-12-06', label: 'S 6', weekend: true, today: false },
    { key: '2026-12-07', label: 'M 7', weekend: false, today: false },
    { key: '2026-12-08', label: 'T 8', weekend: false, today: false },
    { key: '2026-12-09', label: 'W 9', weekend: false, today: false },
    { key: '2026-12-10', label: 'T 10', weekend: false, today: false },
    { key: '2026-12-11', label: 'F 11', weekend: false, today: false },
    { key: '2026-12-12', label: 'S 12', weekend: true, today: false },
    { key: '2026-12-13', label: 'S 13', weekend: true, today: false },
    { key: '2026-12-14', label: 'M 14', weekend: false, today: true }
  ],

  people: [
    { id: 'p1', name: 'jeeva', email: 'jj4068358@gmail.com', role: 'Core Specialist', expectedToday: true, records: { '2026-12-10': 'in', '2026-12-11': 'in' } },
    { id: 'p2', name: 'Muthu Kumar', email: 'ramh8793@gmail.com', role: 'AI/ML Intern', expectedToday: true, records: { '2026-12-10': 'in', '2026-12-11': 'in' } },
    { id: 'p3', name: 'vinay', email: 'vinay@tarcin.in', role: 'Staff Member', expectedToday: true, records: { '2026-12-11': 'in' } },
    { id: 'p4', name: 'vinaykirithic', email: 'vinaykirithic@tarcin.in', role: 'Associate', expectedToday: true, records: { '2026-12-09': 'in', '2026-12-10': 'in', '2026-12-11': 'leave' } },
    { id: 'p5', name: '[QA-DEEP] Intern Alpha', email: 'qa.deep.intern.1211@example.com', role: 'Full-Time Employee', expectedToday: true, records: {} },
    { id: 'p6', name: '[QA-DEEP] Intern Beta', email: 'qa.deep.beta.1211@example.com', role: 'Intern', expectedToday: true, records: {} },
    { id: 'p7', name: '[QA-DEEP] Test User', email: 'qa.deep.test@tarcin.in', role: 'Associate Software Engineer', expectedToday: true, records: {} },
    { id: 'p8', name: 'Dummy Employee 1', email: 'dummy.emp1@tarcin.in', role: 'Core Specialist', expectedToday: true, records: {} },
    { id: 'p9', name: 'Dummy Employee 2', email: 'dummy.emp2@tarcin.in', role: 'Core Specialist', expectedToday: true, records: {} },
    { id: 'p10', name: 'Dummy Employee 3', email: 'dummy.emp3@tarcin.in', role: 'Core Specialist', expectedToday: true, records: {} },
    { id: 'p11', name: 'Dummy HR 1', email: 'dummy.hr1@tarcin.in', role: 'HR', expectedToday: true, records: {} },
    { id: 'p12', name: 'Dummy HR 2', email: 'dummy.hr2@tarcin.in', role: 'HR', expectedToday: true, records: {} },
    { id: 'p13', name: 'Dummy Intern 1', email: 'dummy.intern1@tarcin.in', role: 'Intern', expectedToday: true, records: {} },
    { id: 'p14', name: 'Dummy Intern 2', email: 'dummy.intern2@tarcin.in', role: 'Intern', expectedToday: true, records: {} },
    { id: 'p15', name: 'Dummy Intern 3', email: 'dummy.intern3@tarcin.in', role: 'Intern', expectedToday: true, records: {} },
    { id: 'p16', name: 'QA Employee', email: 'qa.emp@tarcin.in', role: 'Employee', expectedToday: true, records: {} },
    { id: 'p17', name: 'QA HR', email: 'qa.hr@tarcin.in', role: 'HR', expectedToday: true, records: {} },
    { id: 'p18', name: 'QA Intern', email: 'qa.intern@tarcin.in', role: 'Intern', expectedToday: true, records: {} },
    { id: 'p19', name: 'QA Mentor', email: 'qa.mentor@tarcin.in', role: 'Mentor', expectedToday: false, records: {} },
    { id: 'p20', name: 'QA Mentor 2', email: 'qa.mentor2@tarcin.in', role: 'Mentor', expectedToday: false, records: {} },
    { id: 'p21', name: 'QA Intern 3', email: 'qa.intern3@tarcin.in', role: 'Intern', expectedToday: false, records: {} },
    { id: 'p22', name: 'QA Intern 4', email: 'qa.intern4@tarcin.in', role: 'Intern', expectedToday: false, records: {} }
  ],

  markToday(personId, status) {
    const p = this.people.find(x => x.id === personId);
    if (!p) return;
    if (!status) {
      delete p.records['2026-12-14'];
    } else {
      p.records['2026-12-14'] = status;
    }
  }
};
