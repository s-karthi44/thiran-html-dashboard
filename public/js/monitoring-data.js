// Data Adapter matching GET /api/ceo/employees (25+ realistic Thiran staff & interns)
const EXTRA_NAMES = [
  ['Karthikeyan S', 'AI/ML Intern', 'karthishai37@gmail.com', 'AI/ML', 4],
  ['Muthu Kumar', 'AI/ML Intern', 'ramh8793@gmail.com', 'AI/ML', 3],
  ['Monisha S', 'AI/ML Intern', 'monisha.s@tarcin.in', 'AI/ML', 5],
  ['Sahana S', 'AI/ML Intern', 'sahana.s@tarcin.in', 'AI/ML', 4],
  ['P.I. Pavithra', 'Embedded & IoT Intern', 'pavithra@tarcin.in', 'Embedded & IoT', 3],
  ['QA Intern', 'Web Dev Intern', 'qa.intern@tarcin.in', 'Web Development', 2],
  ['QA Intern 2', 'AI/ML Intern', 'qa.intern2@tarcin.in', 'AI/ML', 2],
  ['QA Intern 3', 'Data Science Intern', 'qa.intern3@tarcin.in', 'Data Science', 1],
  ['QA HR', 'HR Specialist', 'qa.hr@tarcin.in', 'Operations', 3],
  ['vinaykirithic', 'Associate', 'vinay@tarcin.in', 'Engineering', 4],
  ['Arun Kumar', 'Backend Engineer', 'arun.k@tarcin.in', 'Engineering', 5],
  ['Divya R', 'UI/UX Designer', 'divya.r@tarcin.in', 'Design', 3],
  ['Surya P', 'QA Engineer', 'surya.p@tarcin.in', 'Quality', 4],
  ['Keerthana M', 'Data Analyst', 'keerthana.m@tarcin.in', 'Data Science', 2],
  ['Rahul V', 'DevOps Engineer', 'rahul.v@tarcin.in', 'Infrastructure', 3],
];

const BASE_10 = [
  { id: 'e1', name: '[QA-DEEP] Test User', role: 'Associate Software Engineer', email: 'qa.deep.test@tarcin.in', department: 'Engineering', attendance: { state: 'not_checked_in', checkInAt: null }, worklogState: 'no_plan', activeTasks: 0, blockedTasks: 0 },
  { id: 'e2', name: 'Dummy Employee 1', role: 'Core Specialist', email: 'dummy.emp1@tarcin.in', department: 'Operations', attendance: { state: 'not_checked_in', checkInAt: null }, worklogState: 'no_plan', activeTasks: 6, blockedTasks: 0 },
  { id: 'e3', name: 'Dummy Employee 2', role: 'Core Specialist', email: 'dummy.emp2@tarcin.in', department: 'Operations', attendance: { state: 'not_checked_in', checkInAt: null }, worklogState: 'no_plan', activeTasks: 6, blockedTasks: 0 },
  { id: 'e4', name: 'Dummy Employee 3', role: 'Core Specialist', email: 'dummy.emp3@tarcin.in', department: 'Operations', attendance: { state: 'not_checked_in', checkInAt: null }, worklogState: 'no_plan', activeTasks: 6, blockedTasks: 0 },
  { id: 'e5', name: 'jeeva', role: 'Core Specialist', email: 'jj4068358@gmail.com', department: 'Engineering', attendance: { state: 'not_checked_in', checkInAt: null }, worklogState: 'no_plan', activeTasks: 9, blockedTasks: 0 },
  { id: 'e6', name: 'QA Employee', role: 'Core Specialist', email: 'qa.employee@tarcin.in', department: 'Operations', attendance: { state: 'not_checked_in', checkInAt: null }, worklogState: 'no_plan', activeTasks: 0, blockedTasks: 0 },
  { id: 'e7', name: 'QA Intern 4', role: 'Junior Security Engineer', email: 'qa.intern4@tarcin.in', department: 'Cybersecurity', attendance: { state: 'not_checked_in', checkInAt: null }, worklogState: 'no_plan', activeTasks: 0, blockedTasks: 0 },
  { id: 'e8', name: 'QA Mentor', role: 'Mentor', email: 'qa.mentor@tarcin.in', department: 'Enterprise', attendance: { state: 'not_checked_in', checkInAt: null }, worklogState: 'no_plan', activeTasks: 0, blockedTasks: 0 },
  { id: 'e9', name: 'QA Mentor 2', role: 'Mentor', email: 'qa.mentor2@tarcin.in', department: 'Enterprise', attendance: { state: 'not_checked_in', checkInAt: null }, worklogState: 'no_plan', activeTasks: 0, blockedTasks: 0 },
  { id: 'e10', name: 'TARCIN Admin', role: 'Admin', email: 'ceo@tarcin.in', department: 'Executive', attendance: { state: 'not_checked_in', checkInAt: null }, worklogState: 'no_plan', activeTasks: 0, blockedTasks: 0 },
];

const ALL_25 = [
  ...BASE_10,
  ...EXTRA_NAMES.map(([name, role, email, department, activeTasks], idx) => ({
    id: `e${11 + idx}`,
    name,
    role,
    email,
    department,
    attendance: { state: 'not_checked_in', checkInAt: null },
    worklogState: 'no_plan',
    activeTasks,
    blockedTasks: 0,
  })),
];

window.MonitoringStore = {
  liveSimulated: false,
  baseEmployees: ALL_25,
  getEmployees() {
    if (!this.liveSimulated) return this.baseEmployees;
    return this.baseEmployees.map((emp, i) => {
      if (i % 5 === 0) return { ...emp, attendance: { state: 'checked_in', checkInAt: '09:32 am' }, worklogState: 'submitted' };
      if (i % 5 === 1 || i % 5 === 2) return { ...emp, attendance: { state: 'checked_in', checkInAt: '09:45 am' }, worklogState: 'in_progress' };
      if (i % 7 === 0) return { ...emp, attendance: { state: 'on_break', checkInAt: '09:40 am' }, worklogState: 'in_progress' };
      if (i === 3 || i === 14) return { ...emp, attendance: { state: 'checked_in', checkInAt: '10:05 am' }, worklogState: 'no_plan', blockedTasks: 1 };
      return emp;
    });
  },
};
