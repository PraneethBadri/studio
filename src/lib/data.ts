import type { PersonalInfo, Education, Experience, Achievement, Certification } from '@/lib/types';

export const personalInfo: PersonalInfo = {
  name: "B.Praneeth",
  title: "Computer Science Engineering Fresher",
  contact: {
    email: "b.praneeth@email.com",
    phone: "+1 234 567 890",
    address: "Mountain View, California"
  },
  summary: "A recent Computer Science Engineering graduate with a passion for developing innovative software solutions. Eager to apply my knowledge of programming languages, data structures, and algorithms to a challenging role. A quick learner with strong problem-solving skills, seeking to contribute to a dynamic team and grow as a software engineer."
};

export const education: Education[] = [
  {
    institution: "State University",
    degree: "Bachelor of Technology in Computer Science Engineering",
    years: "2020 - 2024",
    details: "Graduated with a GPA of 3.8/4.0. Key coursework included Data Structures, Algorithms, Operating Systems, Database Management, and Software Engineering."
  },
  {
    institution: "City High School",
    degree: "High School Diploma",
    years: "2018 - 2020",
    details: "Focused on Science and Mathematics curriculum."
  }
];

export const skills = {
  technical: [
    "Java", "Python", "C++", "JavaScript", "HTML/CSS", "React", "Node.js", "SQL", "MongoDB", "Git", "Docker"
  ],
  soft: [
    "Problem Solving", "Team Collaboration", "Communication", "Adaptability", "Time Management", "Creativity"
  ]
};

export const workExperience: Experience[] = [
  {
    role: "Software Engineer Intern",
    company: "Tech Solutions Inc.",
    years: "Summer 2023",
    description: "Developed and maintained features for a web-based client management system using React and Node.js. Collaborated with a team of 5 engineers in an agile environment, participating in daily stand-ups and sprint planning. Wrote unit tests to ensure code quality and reliability."
  },
  {
    role: "Capstone Project: E-commerce Platform",
    company: "State University",
    years: "2023 - 2024",
    description: "Led a team of 3 to design and build a full-stack e-commerce website. Implemented features like user authentication, product catalog, shopping cart, and a recommendation engine using collaborative filtering. The tech stack included React, Express.js, and MongoDB."
  }
];

export const achievements: Achievement[] = [
  {
    title: "Winner, 'CodeFest' Hackathon",
    year: "2023",
    description: "Won first place out of 50 teams in a 24-hour university-level hackathon for developing a mobile app that helps students find study partners."
  },
  {
    title: "Dean's List",
    year: "2021-2024",
    description: "Consistently named to the Dean's List for academic excellence."
  }
];

export const certifications: Certification[] = [
  {
    name: "Certified Associate in Python Programming (PCAP)",
    issuer: "Python Institute",
    year: "2023",
    verifyUrl: "#"
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2024",
    verifyUrl: "#"
  }
];
