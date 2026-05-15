// Mock data for demo when Supabase is not configured

export const mockProfile = {
  id: 'demo-student-1',
  email: 'student@vnit.ac.in',
  role: 'student',
  name: 'Arjun Sharma',
  roll_no: 'BT21CSE042',
  department: 'Computer Science',
  avatar_initials: 'AS',
}

export const mockProfessorProfile = {
  id: 'demo-prof-1',
  email: 'professor@vnit.ac.in',
  role: 'professor',
  name: 'Dr. Rajesh Kumar',
  roll_no: null,
  department: 'Computer Science',
  avatar_initials: 'RK',
}

export const mockCourses = [
  { id: 'c1', name: 'Data Structures and Algorithms', code: 'CS301', department: 'Computer Science', credits: 4, type: 'Core', students: 62, status: 'Active', professor: 'Dr. Rajesh Kumar' },
  { id: 'c2', name: 'Database Management Systems', code: 'CS302', department: 'Computer Science', credits: 3, type: 'Core', students: 58, status: 'Active', professor: 'Dr. Priya Nair' },
  { id: 'c3', name: 'Computer Networks', code: 'CS303', department: 'Computer Science', credits: 3, type: 'Core', students: 55, status: 'Active', professor: 'Dr. Amit Verma' },
  { id: 'c4', name: 'Operating Systems', code: 'CS304', department: 'Computer Science', credits: 4, type: 'Core', students: 60, status: 'Active', professor: 'Dr. Sunita Rao' },
  { id: 'c5', name: 'Machine Learning', code: 'CS401', department: 'Computer Science', credits: 3, type: 'Elective', students: 45, status: 'Active', professor: 'Dr. Rajesh Kumar' },
  { id: 'c6', name: 'Digital Signal Processing', code: 'EC301', department: 'Electronics & Comm.', credits: 4, type: 'Core', students: 48, status: 'Active', professor: 'Dr. Meena Iyer' },
  { id: 'c7', name: 'Control Systems', code: 'EE301', department: 'Electrical', credits: 3, type: 'Core', students: 40, status: 'Active', professor: 'Dr. Vikram Singh' },
  { id: 'c8', name: 'Fluid Mechanics', code: 'ME301', department: 'Mechanical', credits: 4, type: 'Core', students: 52, status: 'Active', professor: 'Dr. Anand Joshi' },
]

export const mockStudents = [
  { id: 's1', name: 'Arjun Sharma', roll_no: 'BT21CSE042', marks: 87, attendance: 92, grade: 'AB' },
  { id: 's2', name: 'Priya Patel', roll_no: 'BT21CSE018', marks: 94, attendance: 96, grade: 'AA' },
  { id: 's3', name: 'Rahul Gupta', roll_no: 'BT21CSE031', marks: 76, attendance: 85, grade: 'BB' },
  { id: 's4', name: 'Sneha Reddy', roll_no: 'BT21CSE055', marks: 68, attendance: 78, grade: 'BC' },
  { id: 's5', name: 'Karan Mehta', roll_no: 'BT21CSE007', marks: 55, attendance: 72, grade: 'CC' },
  { id: 's6', name: 'Ananya Singh', roll_no: 'BT21CSE063', marks: 91, attendance: 94, grade: 'AA' },
  { id: 's7', name: 'Vikram Nair', roll_no: 'BT21CSE029', marks: 82, attendance: 88, grade: 'AB' },
  { id: 's8', name: 'Divya Krishnan', roll_no: 'BT21CSE047', marks: 73, attendance: 81, grade: 'BB' },
  { id: 's9', name: 'Rohan Joshi', roll_no: 'BT21CSE012', marks: 45, attendance: 65, grade: 'DD' },
  { id: 's10', name: 'Meera Iyer', roll_no: 'BT21CSE038', marks: 88, attendance: 91, grade: 'AB' },
  { id: 's11', name: 'Aditya Kumar', roll_no: 'BT21CSE021', marks: 62, attendance: 76, grade: 'BC' },
  { id: 's12', name: 'Pooja Verma', roll_no: 'BT21CSE059', marks: 79, attendance: 87, grade: 'BB' },
]

export const mockGrades = [
  { id: 'g1', course_id: 'c1', student_id: 'demo-student-1', marks: 87, grade: 'AB', attendance: 92, credits: 4, points: 9, course_name: 'Data Structures and Algorithms', course_code: 'CS301' },
  { id: 'g2', course_id: 'c2', student_id: 'demo-student-1', marks: 94, grade: 'AA', attendance: 96, credits: 3, points: 10, course_name: 'Database Management Systems', course_code: 'CS302' },
  { id: 'g3', course_id: 'c3', student_id: 'demo-student-1', marks: 76, grade: 'BB', attendance: 85, credits: 3, points: 8, course_name: 'Computer Networks', course_code: 'CS303' },
  { id: 'g4', course_id: 'c4', student_id: 'demo-student-1', marks: 68, grade: 'BC', attendance: 78, credits: 4, points: 7, course_name: 'Operating Systems', course_code: 'CS304' },
  { id: 'g5', course_id: 'c5', student_id: 'demo-student-1', marks: 91, grade: 'AA', attendance: 94, credits: 3, points: 10, course_name: 'Machine Learning', course_code: 'CS401' },
  { id: 'g6', course_id: 'c6', student_id: 'demo-student-1', marks: 82, grade: 'AB', attendance: 88, credits: 3, points: 9, course_name: 'Digital Signal Processing', course_code: 'EC301' },
  { id: 'g7', course_id: 'c7', student_id: 'demo-student-1', marks: 55, grade: 'CC', attendance: 72, credits: 2, points: 6, course_name: 'Engineering Ethics', course_code: 'HS301' },
  { id: 'g8', course_id: 'c8', student_id: 'demo-student-1', marks: 73, grade: 'BB', attendance: 81, credits: 2, points: 8, course_name: 'Technical Communication', course_code: 'HS302' },
]

export const mockFees = [
  {
    id: 'f1',
    fee_type: 'tuition',
    amount: 62500,
    due_date: '2024-01-15',
    status: 'Overdue',
    billing_cycle: 'Semester I (2024-25)',
    transaction_id: null,
    paid_at: null,
  },
  {
    id: 'f2',
    fee_type: 'hostel',
    amount: 48000,
    due_date: '2024-01-20',
    status: 'Pending',
    billing_cycle: 'Semester I (2024-25)',
    transaction_id: null,
    paid_at: null,
  },
]

export const mockTransactions = [
  { id: 't1', transaction_ref: 'TXN2024001234', category: 'Tuition Fee', date: '2023-07-10', amount: 62500 },
  { id: 't2', transaction_ref: 'TXN2024001189', category: 'Hostel Fee', date: '2023-07-12', amount: 48000 },
  { id: 't3', transaction_ref: 'TXN2023002341', category: 'Tuition Fee', date: '2023-01-08', amount: 62500 },
  { id: 't4', transaction_ref: 'TXN2023002298', category: 'Hostel Fee', date: '2023-01-10', amount: 45000 },
]

export const mockHostel = {
  hostel_name: 'Hostel Block C',
  room_number: '204',
  block: 'C',
  allotment_date: '2021-07-15',
}

export const mockFeedbackCourses = [
  { id: 'c1', name: 'Data Structures and Algorithms', code: 'CS301', professor: 'Dr. Rajesh Kumar', submitted: false },
  { id: 'c2', name: 'Database Management Systems', code: 'CS302', professor: 'Dr. Priya Nair', submitted: false },
  { id: 'c3', name: 'Computer Networks', code: 'CS303', professor: 'Dr. Amit Verma', submitted: true },
  { id: 'c5', name: 'Machine Learning', code: 'CS401', professor: 'Dr. Rajesh Kumar', submitted: false },
]

export const feedbackQuestions = [
  'How would you rate the overall teaching quality of this course?',
  'How well did the instructor explain complex concepts?',
  'How effective were the course materials and resources?',
  'How responsive was the instructor to student queries?',
  'How well was the course content organized and structured?',
  'How relevant was the course content to your learning goals?',
  'How fair and transparent was the evaluation process?',
  'How would you rate the overall course experience?',
]

export const mockNotifications = [
  { id: 'n1', message: 'Fee payment deadline approaching — Tuition Fee due in 2 days', read: false, created_at: new Date().toISOString() },
  { id: 'n2', message: 'Grade submission open for CS301 — Data Structures', read: false, created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: 'n3', message: 'New course material uploaded for CS302', read: true, created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: 'n4', message: 'Hostel allotment confirmed for Block C, Room 204', read: true, created_at: new Date(Date.now() - 172800000).toISOString() },
]

export const mockDepartments = [
  { id: 'd1', name: 'Computer Science', code: 'CSE', course_count: 24 },
  { id: 'd2', name: 'Electronics & Comm.', code: 'ECE', course_count: 18 },
  { id: 'd3', name: 'Mechanical', code: 'ME', course_count: 15 },
  { id: 'd4', name: 'Electrical', code: 'EE', course_count: 12 },
  { id: 'd5', name: 'Civil', code: 'CE', course_count: 9 },
  { id: 'd6', name: 'Metallurgy', code: 'MT', course_count: 7 },
  { id: 'd7', name: 'Chemical', code: 'CH', course_count: 6 },
]

export const mockGradeIntervals = [
  { id: 'gi1', grade_label: 'AA', min_marks: 90, max_marks: 100, points: 10, description: 'Outstanding' },
  { id: 'gi2', grade_label: 'AB', min_marks: 80, max_marks: 89, points: 9, description: 'Excellent' },
  { id: 'gi3', grade_label: 'BB', min_marks: 70, max_marks: 79, points: 8, description: 'Very Good' },
  { id: 'gi4', grade_label: 'BC', min_marks: 60, max_marks: 69, points: 7, description: 'Good' },
  { id: 'gi5', grade_label: 'CC', min_marks: 50, max_marks: 59, points: 6, description: 'Average' },
  { id: 'gi6', grade_label: 'CD', min_marks: 45, max_marks: 49, points: 5, description: 'Below Average' },
  { id: 'gi7', grade_label: 'DD', min_marks: 40, max_marks: 44, points: 4, description: 'Marginal Pass' },
  { id: 'gi8', grade_label: 'FF', min_marks: 0, max_marks: 39, points: 0, description: 'Fail' },
]

export const mockProfessorCourses = [
  { id: 'c1', name: 'Data Structures and Algorithms', code: 'CS301', department: 'Computer Science', credits: 4, type: 'Core', students: 62, status: 'Active' },
  { id: 'c5', name: 'Machine Learning', code: 'CS401', department: 'Computer Science', credits: 3, type: 'Elective', students: 45, status: 'Active' },
  { id: 'c9', name: 'Algorithm Design', code: 'CS501', department: 'Computer Science', credits: 3, type: 'Elective', students: 38, status: 'Active' },
  { id: 'c10', name: 'Compiler Design', code: 'CS502', department: 'Computer Science', credits: 4, type: 'Core', students: 55, status: 'Active' },
]

export const mockUpcomingLectures = [
  { id: 'l1', day: 'MON', date: '13 Jan', course: 'Data Structures and Algorithms', time: '09:00 - 10:00 AM', room: 'LH-101' },
  { id: 'l2', day: 'MON', date: '13 Jan', course: 'Machine Learning', time: '11:00 - 12:00 PM', room: 'LH-203' },
  { id: 'l3', day: 'TUE', date: '14 Jan', course: 'Algorithm Design', time: '10:00 - 11:00 AM', room: 'LH-105' },
  { id: 'l4', day: 'WED', date: '15 Jan', course: 'Compiler Design', time: '02:00 - 03:00 PM', room: 'LH-301' },
  { id: 'l5', day: 'THU', date: '16 Jan', course: 'Data Structures and Algorithms', time: '09:00 - 10:00 AM', room: 'LH-101' },
]

export const mockProfessorPay = [
  { id: 'pp1', month: 'December 2024', basic_pay: 85000, allowances: 22000, deductions: 12000, net_pay: 95000, status: 'Paid' },
  { id: 'pp2', month: 'November 2024', basic_pay: 85000, allowances: 22000, deductions: 12000, net_pay: 95000, status: 'Paid' },
  { id: 'pp3', month: 'October 2024', basic_pay: 85000, allowances: 22000, deductions: 12000, net_pay: 95000, status: 'Paid' },
  { id: 'pp4', month: 'September 2024', basic_pay: 85000, allowances: 20000, deductions: 11500, net_pay: 93500, status: 'Paid' },
]

export const mockProfessorQuarters = {
  quarter_number: 'Q-14',
  block: 'Faculty Block A',
  address: 'VNIT Campus, South Ambazari Road, Nagpur - 440010',
  allotment_date: '2019-08-01',
  status: 'Occupied',
}

// ── Professor course attendance data ──
export const mockCourseAttendance = {
  c1: [
    { id: 's1', name: 'Arjun Sharma',   roll_no: 'BT21CSE042', attended: 38, total: 42, pct: 90 },
    { id: 's2', name: 'Priya Patel',    roll_no: 'BT21CSE018', attended: 40, total: 42, pct: 95 },
    { id: 's3', name: 'Rahul Gupta',    roll_no: 'BT21CSE031', attended: 35, total: 42, pct: 83 },
    { id: 's4', name: 'Sneha Reddy',    roll_no: 'BT21CSE055', attended: 32, total: 42, pct: 76 },
    { id: 's5', name: 'Karan Mehta',    roll_no: 'BT21CSE007', attended: 28, total: 42, pct: 67 },
    { id: 's6', name: 'Ananya Singh',   roll_no: 'BT21CSE063', attended: 39, total: 42, pct: 93 },
    { id: 's7', name: 'Vikram Nair',    roll_no: 'BT21CSE029', attended: 36, total: 42, pct: 86 },
    { id: 's8', name: 'Divya Krishnan', roll_no: 'BT21CSE047', attended: 34, total: 42, pct: 81 },
    { id: 's9', name: 'Rohan Joshi',    roll_no: 'BT21CSE012', attended: 24, total: 42, pct: 57 },
    { id: 's10', name: 'Meera Iyer',    roll_no: 'BT21CSE038', attended: 37, total: 42, pct: 88 },
    { id: 's11', name: 'Aditya Kumar',  roll_no: 'BT21CSE021', attended: 31, total: 42, pct: 74 },
    { id: 's12', name: 'Pooja Verma',   roll_no: 'BT21CSE059', attended: 36, total: 42, pct: 86 },
  ],
}

// ── Syllabus topics per course ──
export const mockSyllabus = {
  c1: [
    { id: 't1',  unit: 'Unit 1 — Arrays & Strings',       topic: 'Array basics and traversal',           done: true },
    { id: 't2',  unit: 'Unit 1 — Arrays & Strings',       topic: 'Two-pointer technique',                done: true },
    { id: 't3',  unit: 'Unit 1 — Arrays & Strings',       topic: 'Sliding window problems',              done: true },
    { id: 't4',  unit: 'Unit 1 — Arrays & Strings',       topic: 'String manipulation & hashing',        done: true },
    { id: 't5',  unit: 'Unit 2 — Linked Lists',           topic: 'Singly & doubly linked lists',         done: true },
    { id: 't6',  unit: 'Unit 2 — Linked Lists',           topic: 'Reversal and cycle detection',         done: true },
    { id: 't7',  unit: 'Unit 2 — Linked Lists',           topic: 'Merge and sort linked lists',          done: false },
    { id: 't8',  unit: 'Unit 3 — Stacks & Queues',        topic: 'Stack implementation & applications',  done: false },
    { id: 't9',  unit: 'Unit 3 — Stacks & Queues',        topic: 'Queue and deque problems',             done: false },
    { id: 't10', unit: 'Unit 3 — Stacks & Queues',        topic: 'Monotonic stack patterns',             done: false },
    { id: 't11', unit: 'Unit 4 — Trees',                  topic: 'Binary tree traversals',               done: false },
    { id: 't12', unit: 'Unit 4 — Trees',                  topic: 'BST operations',                       done: false },
    { id: 't13', unit: 'Unit 4 — Trees',                  topic: 'AVL and Red-Black trees',              done: false },
    { id: 't14', unit: 'Unit 5 — Graphs',                 topic: 'BFS and DFS',                          done: false },
    { id: 't15', unit: 'Unit 5 — Graphs',                 topic: 'Shortest path algorithms',             done: false },
    { id: 't16', unit: 'Unit 5 — Graphs',                 topic: 'Minimum spanning tree',                done: false },
    { id: 't17', unit: 'Unit 6 — Dynamic Programming',    topic: 'Memoization and tabulation',           done: false },
    { id: 't18', unit: 'Unit 6 — Dynamic Programming',    topic: 'Classic DP problems (LCS, LIS, 0/1 Knapsack)', done: false },
    { id: 't19', unit: 'Unit 6 — Dynamic Programming',    topic: 'DP on trees and graphs',               done: false },
    { id: 't20', unit: 'Unit 7 — Sorting & Searching',    topic: 'Comparison-based sorts',               done: false },
  ],
  c5: [
    { id: 'm1', unit: 'Unit 1 — Foundations',    topic: 'Linear Algebra review',                done: true },
    { id: 'm2', unit: 'Unit 1 — Foundations',    topic: 'Probability & Statistics',             done: true },
    { id: 'm3', unit: 'Unit 2 — Supervised',     topic: 'Linear & Logistic Regression',         done: true },
    { id: 'm4', unit: 'Unit 2 — Supervised',     topic: 'Decision Trees & Random Forests',      done: false },
    { id: 'm5', unit: 'Unit 2 — Supervised',     topic: 'SVM and Kernel methods',               done: false },
    { id: 'm6', unit: 'Unit 3 — Unsupervised',   topic: 'K-Means Clustering',                   done: false },
    { id: 'm7', unit: 'Unit 3 — Unsupervised',   topic: 'PCA and Dimensionality Reduction',     done: false },
    { id: 'm8', unit: 'Unit 4 — Neural Networks','topic': 'Perceptron and backpropagation',      done: false },
    { id: 'm9', unit: 'Unit 4 — Neural Networks','topic': 'CNNs and RNNs overview',              done: false },
    { id: 'm10', unit: 'Unit 5 — Evaluation',    topic: 'Metrics, cross-validation, overfitting', done: false },
  ],
}

// ── Grades with evaluations ──
export const mockEvaluations = {
  c1: {
    columns: ['Mid-Sem', 'Quiz 1', 'Assignment 1', 'End-Sem'],
    students: [
      { id: 's1', roll_no: 'BT21CSE042', name: 'Arjun Sharma',   evals: [22, 8, 9, 48],  final: 87, grade: 'AB', remark: '' },
      { id: 's2', roll_no: 'BT21CSE018', name: 'Priya Patel',    evals: [25, 9, 10, 50], final: 94, grade: 'AA', remark: '' },
      { id: 's3', roll_no: 'BT21CSE031', name: 'Rahul Gupta',    evals: [19, 7, 8, 42],  final: 76, grade: 'BB', remark: '' },
      { id: 's4', roll_no: 'BT21CSE055', name: 'Sneha Reddy',    evals: [17, 6, 7, 38],  final: 68, grade: 'BC', remark: '' },
      { id: 's5', roll_no: 'BT21CSE007', name: 'Karan Mehta',    evals: [14, 5, 6, 30],  final: 55, grade: 'CC', remark: '' },
      { id: 's6', roll_no: 'BT21CSE063', name: 'Ananya Singh',   evals: [24, 9, 9, 49],  final: 91, grade: 'AA', remark: '' },
      { id: 's7', roll_no: 'BT21CSE029', name: 'Vikram Nair',    evals: [21, 8, 8, 45],  final: 82, grade: 'AB', remark: '' },
      { id: 's8', roll_no: 'BT21CSE047', name: 'Divya Krishnan', evals: [18, 7, 7, 41],  final: 73, grade: 'BB', remark: '' },
      { id: 's9', roll_no: 'BT21CSE012', name: 'Rohan Joshi',    evals: [11, 4, 5, 25],  final: 45, grade: 'DD', remark: 'Needs improvement' },
      { id: 's10', roll_no: 'BT21CSE038', name: 'Meera Iyer',   evals: [22, 8, 9, 49],  final: 88, grade: 'AB', remark: '' },
      { id: 's11', roll_no: 'BT21CSE021', name: 'Aditya Kumar', evals: [16, 6, 6, 34],  final: 62, grade: 'BC', remark: '' },
      { id: 's12', roll_no: 'BT21CSE059', name: 'Pooja Verma',  evals: [20, 7, 8, 44],  final: 79, grade: 'BB', remark: '' },
    ],
    maxMarks: [25, 10, 10, 55],
    submitted: false,
  },
}

// ── Re-exam students (FF grade) ──
export const mockReexamStudents = [
  { id: 'rx1', roll_no: 'BT21CSE012', name: 'Rohan Joshi',   course_id: 'c1', course: 'Data Structures and Algorithms', code: 'CS301', prev_marks: 45, prev_grade: 'FF', new_marks: null, new_grade: null, remark: '', status: 'Pending' },
  { id: 'rx2', roll_no: 'BT21CSE007', name: 'Karan Mehta',   course_id: 'c5', course: 'Machine Learning',               code: 'CS401', prev_marks: 38, prev_grade: 'FF', new_marks: null, new_grade: null, remark: '', status: 'Pending' },
  { id: 'rx3', roll_no: 'BT21CSE033', name: 'Suresh Babu',   course_id: 'c1', course: 'Data Structures and Algorithms', code: 'CS301', prev_marks: 32, prev_grade: 'FF', new_marks: null, new_grade: null, remark: '', status: 'Pending' },
]

// ── Summer term students ──
export const mockSummerStudents = [
  { id: 'sm1', roll_no: 'BT20CSE015', name: 'Deepak Rao',    course_id: 'c1', course: 'Data Structures and Algorithms', code: 'CS301', evals: [null, null], final: null, grade: null, remark: '' },
  { id: 'sm2', roll_no: 'BT20CSE028', name: 'Nisha Gupta',   course_id: 'c1', course: 'Data Structures and Algorithms', code: 'CS301', evals: [null, null], final: null, grade: null, remark: '' },
  { id: 'sm3', roll_no: 'BT20CSE041', name: 'Ravi Shankar',  course_id: 'c5', course: 'Machine Learning',               code: 'CS401', evals: [null, null], final: null, grade: null, remark: '' },
]

// ── Opportunities ──
export const mockOpportunities = [
  { id: 'op1', type: 'Conference', title: 'IEEE International Conference on AI & ML', date: '2025-03-15', deadline: '2025-02-01', organizer: 'IEEE Computer Society', location: 'Bangalore, India', link: '#' },
  { id: 'op2', type: 'Grant',      title: 'SERB Core Research Grant 2025-26',          date: '2025-02-28', deadline: '2025-02-28', organizer: 'SERB, Govt. of India',   location: 'Online',          link: '#' },
  { id: 'op3', type: 'FDP',        title: 'FDP on Deep Learning & Computer Vision',    date: '2025-02-10', deadline: '2025-01-31', organizer: 'IIT Bombay',             location: 'Mumbai, India',   link: '#' },
  { id: 'op4', type: 'Workshop',   title: 'Workshop on Research Methodology',          date: '2025-01-25', deadline: '2025-01-20', organizer: 'VNIT Nagpur',            location: 'Nagpur, India',   link: '#' },
  { id: 'op5', type: 'Conference', title: 'ACM SIGCSE Technical Symposium',            date: '2025-03-01', deadline: '2025-01-15', organizer: 'ACM',                    location: 'Pittsburgh, USA', link: '#' },
  { id: 'op6', type: 'Grant',      title: 'DST INSPIRE Faculty Award',                 date: '2025-04-30', deadline: '2025-03-15', organizer: 'DST, Govt. of India',    location: 'Online',          link: '#' },
  { id: 'op7', type: 'FDP',        title: 'AICTE Sponsored FDP on Cloud Computing',   date: '2025-02-17', deadline: '2025-02-05', organizer: 'NIT Warangal',           location: 'Warangal, India', link: '#' },
  { id: 'op8', type: 'Workshop',   title: 'International Workshop on Cybersecurity',  date: '2025-03-20', deadline: '2025-02-28', organizer: 'DRDO',                   location: 'Delhi, India',    link: '#' },
]

// ── Anonymous feedback remarks ──
export const mockFeedbackRemarks = {
  c1: [
    'The professor explains complex algorithms with great clarity. The step-by-step approach really helps.',
    'Would appreciate more practice problems during lectures. The theory is well-covered.',
    'Excellent teaching style. The real-world examples make concepts easy to understand.',
    'The pace is sometimes fast. Recorded lectures would be very helpful.',
    'Best DSA course I have taken. The problem-solving approach is systematic and effective.',
  ],
  c5: [
    'Very engaging lectures. The hands-on coding sessions are the highlight.',
    'More mathematical derivations would help understand the algorithms better.',
    'The professor is very approachable and responds to doubts promptly.',
    'Great course overall. The project component adds real value.',
  ],
}

export const mockFeedbackQuestionScores = {
  c1: [8.4, 8.1, 7.9, 8.6, 8.2, 7.8, 8.0, 8.3],
  c5: [9.1, 8.8, 8.5, 9.0, 8.7, 8.9, 8.6, 8.8],
  c9: [7.6, 7.4, 7.8, 7.5, 7.9, 7.3, 7.7, 7.5],
  c10:[8.0, 7.9, 8.1, 8.3, 7.8, 8.0, 7.9, 8.1],
}

export const feedbackQuestionLabels = [
  'Teaching Quality',
  'Concept Clarity',
  'Course Materials',
  'Doubt Resolution',
  'Course Structure',
  'Content Relevance',
  'Evaluation Fairness',
  'Overall Experience',
]
