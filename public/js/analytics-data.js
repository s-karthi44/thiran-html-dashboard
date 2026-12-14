// Data Adapter for GET /api/ceo/analytics
window.AnalyticsStore = {
  waffleMembers: [
    ...Array.from({ length: 10 }, (_, i) => ({ id: `s${i + 1}`, name: `Staff ${i + 1}`, type: 'STAFF', mapped: i < 7 })),
    ...Array.from({ length: 8 }, (_, i) => ({ id: `i${i + 1}`, name: `Intern ${i + 1}`, type: 'INTERN', mapped: i < 5 })),
  ],
  supervisors: [
    { id: 'sup1', name: 'QA Mentor', email: 'qa.mentor@tarcin.in', staff: 0, interns: 3, total: 3, span: 'Light Span', reports: ['Muthu Kumar', 'QA Intern', 'QA Intern 2'] },
    { id: 'sup2', name: 'jeeva', email: 'jj4068358@gmail.com', staff: 2, interns: 0, total: 2, span: 'Light Span', reports: ['Dummy Employee 1', 'Dummy Employee 2'] },
    { id: 'sup3', name: 'QA Mentor 2', email: 'qa.mentor2@tarcin.in', staff: 0, interns: 1, total: 1, span: 'Light Span', reports: ['QA Intern 3'] },
    { id: 'sup4', name: 'Muthu Kumar', email: 'ramh8793@gmail.com', staff: 0, interns: 1, total: 1, span: 'Light Span', reports: ['QA Intern 2'] },
    { id: 'sup5', name: 'vinay', email: 'vinaykirithic581@gmail.com', staff: 1, interns: 0, total: 1, span: 'Light Span', reports: ['vinaykirithic'] },
    { id: 'sup6', name: 'vinaykirithic', email: 'vinaykirithickumaran@gmail.com', staff: 1, interns: 0, total: 1, span: 'Light Span', reports: ['Dummy Employee 3'] },
  ],
};
