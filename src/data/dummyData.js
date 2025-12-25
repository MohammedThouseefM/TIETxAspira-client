// Dummy data for the Aspira platform

export const courses = [
    {
        id: 1,
        name: 'Data Structures & Algorithms',
        code: 'CSE201',
        instructor: 'Dr. Rajesh Sharma',
        credits: 4,
        progress: 75,
        schedule: 'Mon, Wed, Fri - 10:00 AM',
        nextClass: 'Tomorrow at 10:00 AM',
        status: 'active'
    },
    {
        id: 2,
        name: 'Web Development',
        code: 'CSE305',
        instructor: 'Prof. Amit Kumar',
        credits: 3,
        progress: 60,
        schedule: 'Tue, Thu - 2:00 PM',
        nextClass: 'Today at 2:00 PM',
        status: 'active'
    },
    {
        id: 3,
        name: 'Machine Learning',
        code: 'CSE401',
        instructor: 'Dr. Priya Patel',
        credits: 4,
        progress: 45,
        schedule: 'Mon, Wed - 11:30 AM',
        nextClass: 'Dec 28 at 11:30 AM',
        status: 'active'
    },
    {
        id: 4,
        name: 'Database Management Systems',
        code: 'CSE202',
        instructor: 'Prof. Suresh Reddy',
        credits: 3,
        progress: 80,
        schedule: 'Tue, Thu - 9:00 AM',
        nextClass: 'Dec 27 at 9:00 AM',
        status: 'active'
    },
    {
        id: 5,
        name: 'Computer Networks',
        code: 'CSE301',
        instructor: 'Dr. Kavita Singh',
        credits: 4,
        progress: 55,
        schedule: 'Wed, Fri - 3:00 PM',
        nextClass: 'Tomorrow at 3:00 PM',
        status: 'active'
    },
    {
        id: 6,
        name: 'Software Engineering',
        code: 'CSE302',
        instructor: 'Prof. Vikram Mehta',
        credits: 3,
        progress: 70,
        schedule: 'Mon, Thu - 1:00 PM',
        nextClass: 'Dec 29 at 1:00 PM',
        status: 'active'
    },
];

export const projects = [
    {
        id: 1,
        name: 'E-Commerce Platform',
        description: 'Full-stack web application with React and Node.js',
        status: 'in-progress',
        progress: 65,
        team: ['You', 'Rahul', 'Priya'],
        deadline: 'Jan 15, 2025',
        course: 'Web Development'
    },
    {
        id: 2,
        name: 'ML Image Classifier',
        description: 'CNN-based image classification using TensorFlow',
        status: 'in-progress',
        progress: 40,
        team: ['You', 'Amit', 'Sneha', 'Karan'],
        deadline: 'Jan 20, 2025',
        course: 'Machine Learning'
    },
    {
        id: 3,
        name: 'Database Optimization',
        description: 'Query optimization and indexing strategies',
        status: 'completed',
        progress: 100,
        team: ['You', 'Vikram'],
        deadline: 'Dec 20, 2024',
        course: 'DBMS'
    },
    {
        id: 4,
        name: 'Network Protocol Analyzer',
        description: 'Packet analysis tool using Python',
        status: 'in-progress',
        progress: 30,
        team: ['You', 'Neha', 'Rohit'],
        deadline: 'Feb 5, 2025',
        course: 'Computer Networks'
    },
];

export const timesheets = [
    { id: 1, date: 'Dec 25, 2024', project: 'E-Commerce Platform', hours: 4, task: 'Frontend Development', status: 'approved' },
    { id: 2, date: 'Dec 24, 2024', project: 'ML Image Classifier', hours: 3, task: 'Model Training', status: 'approved' },
    { id: 3, date: 'Dec 23, 2024', project: 'E-Commerce Platform', hours: 5, task: 'API Integration', status: 'pending' },
    { id: 4, date: 'Dec 22, 2024', project: 'Network Protocol Analyzer', hours: 2, task: 'Documentation', status: 'approved' },
    { id: 5, date: 'Dec 21, 2024', project: 'ML Image Classifier', hours: 6, task: 'Data Preprocessing', status: 'approved' },
    { id: 6, date: 'Dec 20, 2024', project: 'Database Optimization', hours: 4, task: 'Query Optimization', status: 'approved' },
];

export const interviews = [
    {
        id: 1,
        company: 'Google',
        position: 'Software Engineer Intern',
        date: 'Jan 10, 2025',
        time: '10:00 AM',
        type: 'Technical',
        mode: 'Virtual',
        status: 'scheduled',
        interviewer: 'Sarah Johnson'
    },
    {
        id: 2,
        company: 'Microsoft',
        position: 'SDE Intern',
        date: 'Jan 8, 2025',
        time: '2:00 PM',
        type: 'HR Round',
        mode: 'Virtual',
        status: 'scheduled',
        interviewer: 'Raj Patel'
    },
    {
        id: 3,
        company: 'Amazon',
        position: 'Software Development Intern',
        date: 'Dec 20, 2024',
        time: '11:00 AM',
        type: 'Technical',
        mode: 'On-site',
        status: 'completed',
        interviewer: 'Emily Chen'
    },
    {
        id: 4,
        company: 'Meta',
        position: 'Frontend Engineer Intern',
        date: 'Dec 15, 2024',
        time: '3:30 PM',
        type: 'Technical',
        mode: 'Virtual',
        status: 'completed',
        interviewer: 'David Kim'
    },
];

export const achievements = [
    {
        id: 1,
        title: 'Top Performer',
        description: 'Achieved 95%+ in Data Structures & Algorithms',
        icon: 'Trophy',
        date: 'Dec 2024',
        category: 'Academic',
        color: 'gold'
    },
    {
        id: 2,
        title: 'Project Excellence',
        description: 'Best project award in Web Development course',
        icon: 'Award',
        date: 'Nov 2024',
        category: 'Project',
        color: 'primary'
    },
    {
        id: 3,
        title: 'Hackathon Winner',
        description: '1st place in TIET Annual Hackathon 2024',
        icon: 'Medal',
        date: 'Oct 2024',
        category: 'Competition',
        color: 'gold'
    },
    {
        id: 4,
        title: 'Perfect Attendance',
        description: '100% attendance in Fall 2024 semester',
        icon: 'Star',
        date: 'Dec 2024',
        category: 'Attendance',
        color: 'success'
    },
    {
        id: 5,
        title: 'Research Paper Published',
        description: 'Published paper on ML applications in IEEE conference',
        icon: 'Award',
        date: 'Sep 2024',
        category: 'Research',
        color: 'primary'
    },
    {
        id: 6,
        title: 'Coding Champion',
        description: 'Solved 500+ problems on LeetCode',
        icon: 'Trophy',
        date: 'Aug 2024',
        category: 'Skill',
        color: 'secondary'
    },
];

export const announcements = [
    {
        id: 1,
        title: 'Winter Break Schedule',
        content: 'The institute will be closed from Dec 26 to Jan 5. Classes resume on Jan 6, 2025.',
        date: 'Dec 24, 2024',
        type: 'important',
        author: 'Administration'
    },
    {
        id: 2,
        title: 'Placement Drive - Google',
        content: 'Google is visiting campus on Jan 15 for SDE intern positions. Eligible students should register by Jan 5.',
        date: 'Dec 23, 2024',
        type: 'placement',
        author: 'Placement Cell'
    },
    {
        id: 3,
        title: 'Library Hours Extended',
        content: 'During exam week (Jan 10-20), the library will remain open 24/7 for student convenience.',
        date: 'Dec 22, 2024',
        type: 'general',
        author: 'Library'
    },
    {
        id: 4,
        title: 'Hackathon 2025 Registration Open',
        content: 'Annual TIET Hackathon will be held on Feb 15-16. Register your team before Jan 31.',
        date: 'Dec 20, 2024',
        type: 'event',
        author: 'Technical Society'
    },
    {
        id: 5,
        title: 'Mid-Semester Exam Schedule',
        content: 'Mid-semester exams will be conducted from Jan 25-30. Detailed timetable will be shared soon.',
        date: 'Dec 18, 2024',
        type: 'academic',
        author: 'Examination Cell'
    },
    {
        id: 6,
        title: 'Guest Lecture on AI',
        content: 'Dr. Andrew Ng will deliver a guest lecture on "Future of AI" on Jan 12 at 4 PM in Auditorium.',
        date: 'Dec 15, 2024',
        type: 'event',
        author: 'CSE Department'
    },
];

export const userProfile = {
    name: 'Arjun Sharma',
    email: 'arjun.sharma@tiet.edu',
    enrollmentId: 'TIET2024001',
    phone: '+91 98765 43210',
    department: 'Computer Science & Engineering',
    semester: '5th Semester',
    batch: '2022-2026',
    cgpa: '8.9',
    location: 'Patiala, Punjab',
    dateOfBirth: 'March 15, 2004'
};

export const skills = [
    'JavaScript', 'React', 'Node.js', 'Python', 'Machine Learning',
    'Data Structures', 'Algorithms', 'SQL', 'Git', 'AWS'
];
