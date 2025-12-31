// TEMPORARY DATA (CLEAN & REQUIRED ONLY)

export let role = "student";

/* ================================
   TEACHERS
================================ */
export const teachersData = [
  {
    id: 1,
    teacherId: "TCH001",
    name: "Tisha Sharma",
    email: "tisha@gmail.com",
    photo: "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg",
    phone: "9876543210",
    subjects: ["Math", "Geometry"],
    classes: ["5A", "6B"],
    address: "Delhi, India",
  },
  {
    id: 2,
    teacherId: "TCH002",
    name: "Rahul Verma",
    email: "rahul@gmail.com",
    photo: "https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg",
    phone: "9876543201",
    subjects: ["Physics"],
    classes: ["7A", "8B"],
    address: "Lucknow, India",
  },
  {
    id: 3,
    teacherId: "TCH003",
    name: "Sneha Iyer",
    email: "sneha@gmail.com",
    photo: "https://images.pexels.com/photos/1187765/pexels-photo-1187765.jpeg",
    phone: "9876543202",
    subjects: ["Biology"],
    classes: ["6A"],
    address: "Chennai, India",
  },
];

/* ================================
   STUDENTS
================================ */
export const studentsData = [
  {
    id: 1,
    studentId: "STD001",
    name: "Isha Singh",
    email: "isha@gmail.com",
    photo: "https://images.pexels.com/photos/2888150/pexels-photo-2888150.jpeg",
    phone: "9123456780",
    grade: 6,
    class: "6A",
    address: "Patna, India",
  },
  {
    id: 2,
    studentId: "STD002",
    name: "Aarav Mehta",
    email: "aarav@gmail.com",
    photo: "https://images.pexels.com/photos/936126/pexels-photo-936126.jpeg",
    phone: "9123456781",
    grade: 7,
    class: "7A",
    address: "Ahmedabad, India",
  },
  {
    id: 3,
    studentId: "STD003",
    name: "Neha Gupta",
    email: "neha@gmail.com",
    photo: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg",
    phone: "9123456782",
    grade: 5,
    class: "5A",
    address: "Jaipur, India",
  },
];

/* ================================
   SUBJECTS
================================ */
export const subjectsData = [
  {
    id: 1,
    name: "Mathematics",
    teachers: ["Tisha Sharma"],
  },
  {
    id: 2,
    name: "Physics",
    teachers: ["Rahul Verma"],
  },
  {
    id: 3,
    name: "Biology",
    teachers: ["Sneha Iyer"],
  },
];

/* ================================
   CLASSES
================================ */
export const classesData = [
  {
    id: 1,
    name: "5A",
    grade: 5,
    capacity: 30,
    supervisor: "Tisha Sharma",
  },
  {
    id: 2,
    name: "6A",
    grade: 6,
    capacity: 28,
    supervisor: "Sneha Iyer",
  },
  {
    id: 3,
    name: "7A",
    grade: 7,
    capacity: 32,
    supervisor: "Rahul Verma",
  },
];

/* ================================
   LESSONS (ONLY ACADEMIC)
================================ */
export const lessonsData = [
  {
    id: 1,
    subject: "Mathematics",
    class: "5A",
    teacher: "Tisha Sharma",
  },
  {
    id: 2,
    subject: "Biology",
    class: "6A",
    teacher: "Sneha Iyer",
  },
  {
    id: 3,
    subject: "Physics",
    class: "7A",
    teacher: "Rahul Verma",
  },
];
