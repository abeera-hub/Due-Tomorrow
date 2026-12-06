
import { FileText, Code, BookOpen } from "lucide-react-native";

// SUBJECTS
export const subjects = [
  {
    id: "1",
    name: "Mobile Application Development",
    materials: 12,
    color: "#B5DCF7",
  },
  {
    id: "2",
    name: "Information Security",
    materials: 8,
    color: "#E3CBFE",
  },
  {
    id: "3",
    name: "Calculus",
    materials: 6,
    color: "#F4E79F",
  },
  {
    id: "4",
    name: "Machine Learning",
    materials: 6,
    color: "#B5DCF7",
  },
];

// HOME DEADLINES
export const deadlines = [
  {
    id: "1",
    title: "Mobile App Development",
    subtitle: "Lab 02",
    time: "10:00 AM",
    color: "#B5DCF7",
    type: "alarm",
  },
  {
    id: "2",
    title: "Information Security",
    subtitle: "Cryptography Midterm",
    time: "Tomorrow",
    color: "#E3CBFE",
    type: "event",
  },
  {
    id: "3",
    title: "Calculus Assignment",
    subtitle: "Problem Set #4 Upload",
    time: "14 November",
    color: "#F4E79F",
  },
];

// TASKS
export const tasks = [
  {
    id: "1",
    subjectId: "1",
    title: "Lab 02",
    subject: "Mobile Application Development",
    deadline: "Tomorrow",
    time: "07 Dec 2026",
    status: "Pending",
    section: "Upcoming",
    remaining: "Due Tomorrow",
  },
  {
    id: "2",
    subjectId: "1",
    title: "State Management Quiz",
    subject: "Mobile Application Development",
    deadline: "Today",
    time: "06 Dec 2026",
    status: "Pending",
    section: "Today",
    remaining: "Due Today",
  },
  {
    id: "3",
    subjectId: "2",
    title: "Cryptography Assignment",
    subject: "Information Security",
    deadline: "10 Dec 2026",
    time: "10 Dec 2026",
    status: "Done",
    section: "Upcoming",
    remaining: "4 Days Left",
  },
  {
    id: "4",
    subjectId: "3",
    title: "Problem Set #4",
    subject: "Calculus",
    deadline: "12 Dec 2026",
    time: "12 Dec 2026",
    status: "Pending",
    section: "Upcoming",
    remaining: "6 Days Left",
  },
  {
    id: "5",
    subjectId: "4",
    title: "ML Project Proposal",
    subject: "Machine Learning",
    deadline: "15 Dec 2026",
    time: "15 Dec 2026",
    status: "Done",
    section: "Upcoming",
    remaining: "9 Days Left",
  },
];

// SUBJECT ANNOUNCEMENTS
export const announcements = {
  "1": [
    {
      id: "1",
      title: "Lab Submission",
      message: "The Lab 05 submission deadline has been updated.",
      date: "Today",
    },
    {
      id: "2",
      title: "Quiz Reminder",
      message: "Prepare for the upcoming State Management quiz.",
      date: "Yesterday",
    },
  ],

  "2": [
    {
      id: "3",
      title: "Midterm Announcement",
      message: "The Information Security midterm is approaching.",
      date: "Today",
    },
  ],

  "3": [
    {
      id: "4",
      title: "Assignment Update",
      message: "The Calculus assignment is available for submission.",
      date: "Yesterday",
    },
  ],

  "4": [
    {
      id: "5",
      title: "Lecture Update",
      message: "Please review the latest Machine Learning lecture.",
      date: "Today",
    },
  ],
};

// SUBJECT STUDY MATERIALS
export const materials = {
  "1": [
    {
      id: "1",
      category: "Architecture",
      title: "01. Introduction to Mobile Architecture",
      author: "By Abeera • 2 days ago",
      icon: FileText,
      color: "#C8E8FF",
    },
    {
      id: "2",
      category: "React Native",
      title: "02. React Native Hooks Cheat Sheet",
      author: "By Kevin L. • 5 days ago",
      icon: Code,
      color: "#E3CBFE",
    },
    {
      id: "3",
      category: "Firebase",
      title: "03. Firebase Authentication Guide",
      author: "By Maria R. • 1 week ago",
      icon: BookOpen,
      color: "#F2E59D",
    },
  ],

  "2": [
    {
      id: "4",
      category: "Cryptography",
      title: "01. Introduction to Cryptography",
      author: "By Abeera • 2 days ago",
      icon: FileText,
      color: "#C8E8FF",
    },
    {
      id: "5",
      category: "Security",
      title: "02. Network Security Notes",
      author: "By Sara • 4 days ago",
      icon: BookOpen,
      color: "#E3CBFE",
    },
  ],

  "3": [
    {
      id: "6",
      category: "Calculus",
      title: "01. Limits and Continuity",
      author: "By Abeera • 3 days ago",
      icon: FileText,
      color: "#C8E8FF",
    },
  ],

  "4": [
    {
      id: "7",
      category: "Machine Learning",
      title: "01. Introduction to Machine Learning",
      author: "By Abeera • Yesterday",
      icon: Code,
      color: "#E3CBFE",
    },
  ],
};

// TASK PROGRESS
export const taskProgress = {
  completed: 2,
  total: 5,
};
