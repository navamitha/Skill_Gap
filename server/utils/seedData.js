require('dotenv').config();
const mongoose = require('mongoose');
const IndustryRole = require('../models/IndustryRole');
const Recommendation = require('../models/Recommendation');
const connectDB = require('../config/db');

const industryRoles = [
  {
    title: 'Software Engineer',
    description: 'Designs, develops, and maintains software applications across various platforms.',
    demandLevel: 'High',
    averageSalary: '₹6–18 LPA',
    hiringIndustries: ['Information Technology', 'Finance', 'E-commerce', 'Healthcare', 'Automotive'],
    requiredSkills: {
      technical: ['Data Structures', 'Algorithms', 'OOP', 'System Design', 'REST APIs', 'Testing', 'React', 'Node.js'],
      nonTechnical: ['Problem Solving', 'Teamwork', 'Communication', 'Time Management'],
      toolsAndLanguages: ['JavaScript', 'Python', 'Git', 'SQL', 'Linux', 'Docker']
    }
  },
  {
    title: 'Data Analyst',
    description: 'Analyses data sets to extract actionable business insights and visualise trends.',
    demandLevel: 'High',
    averageSalary: '₹5–14 LPA',
    hiringIndustries: ['Finance', 'Retail', 'Consulting', 'Telecommunications', 'Healthcare'],
    requiredSkills: {
      technical: ['Data Cleaning', 'Statistical Analysis', 'Data Visualisation', 'Database Management', 'ETL Pipelines'],
      nonTechnical: ['Analytical Thinking', 'Attention to Detail', 'Communication', 'Business Acumen'],
      toolsAndLanguages: ['Python', 'SQL', 'Excel', 'Power BI', 'Tableau', 'Pandas', 'NumPy']
    }
  },
  {
    title: 'Data Scientist',
    description: 'Builds predictive models and ML algorithms to solve complex business problems.',
    demandLevel: 'High',
    averageSalary: '₹8–25 LPA',
    hiringIndustries: ['Technology', 'E-commerce', 'Banking', 'Healthcare', 'Entertainment'],
    requiredSkills: {
      technical: ['Machine Learning', 'Deep Learning', 'Statistical Modelling', 'Feature Engineering', 'NLP', 'Data Visualisation'],
      nonTechnical: ['Critical Thinking', 'Research Skills', 'Communication', 'Problem Solving'],
      toolsAndLanguages: ['Python', 'R', 'SQL', 'TensorFlow', 'scikit-learn', 'Jupyter', 'Git']
    }
  },
  {
    title: 'Full Stack Developer',
    description: 'Develops both frontend and backend of web applications and APIs.',
    demandLevel: 'High',
    averageSalary: '₹5–20 LPA',
    hiringIndustries: ['Software Services', 'Startups', 'Retail', 'Marketing', 'FinTech'],
    requiredSkills: {
      technical: ['Frontend Development', 'Backend Development', 'REST APIs', 'Database Design', 'Authentication', 'Deployment'],
      nonTechnical: ['Problem Solving', 'Communication', 'Collaboration'],
      toolsAndLanguages: ['React', 'Node.js', 'JavaScript', 'MongoDB', 'SQL', 'Git', 'HTML', 'CSS', 'Docker']
    }
  },
  {
    title: 'UI/UX Designer',
    description: 'Creates user-centred designs for web and mobile applications.',
    demandLevel: 'Medium',
    averageSalary: '₹4–12 LPA',
    hiringIndustries: ['Design Agencies', 'Software Development', 'E-commerce', 'Media', 'Gaming'],
    requiredSkills: {
      technical: ['Wireframing', 'Prototyping', 'User Research', 'Usability Testing', 'Responsive Design'],
      nonTechnical: ['Creativity', 'Empathy', 'Attention to Detail', 'Communication'],
      toolsAndLanguages: ['Figma', 'Adobe XD', 'Sketch', 'HTML', 'CSS', 'Zeplin', 'InVision']
    }
  },
  {
    title: 'Cloud Engineer',
    description: 'Designs and manages cloud infrastructure for scalable and reliable applications.',
    demandLevel: 'High',
    averageSalary: '₹8–22 LPA',
    hiringIndustries: ['Cloud Providers', 'IT Consulting', 'Telecommunications', 'Banking', 'Healthcare'],
    requiredSkills: {
      technical: ['Cloud Architecture', 'Networking', 'Security', 'CI/CD', 'Infrastructure as Code', 'Containerisation'],
      nonTechnical: ['Problem Solving', 'Communication', 'Documentation'],
      toolsAndLanguages: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'Linux', 'Git']
    }
  },
  {
    title: 'Cybersecurity Analyst',
    description: 'Protects systems and networks from digital attacks and vulnerabilities.',
    demandLevel: 'High',
    averageSalary: '₹6–18 LPA',
    hiringIndustries: ['Cybersecurity Firms', 'Government', 'Defense', 'Banking', 'Insurance'],
    requiredSkills: {
      technical: ['Network Security', 'Penetration Testing', 'Vulnerability Assessment', 'Incident Response', 'Cryptography', 'SIEM'],
      nonTechnical: ['Analytical Thinking', 'Attention to Detail', 'Ethical Mindset'],
      toolsAndLanguages: ['Linux', 'Python', 'Wireshark', 'Metasploit', 'Nmap', 'Splunk', 'Git']
    }
  },
  {
    title: 'Mobile App Developer',
    description: 'Builds native and cross-platform mobile applications for iOS and Android.',
    demandLevel: 'High',
    averageSalary: '₹5–16 LPA',
    hiringIndustries: ['Mobile App Agencies', 'E-commerce', 'Gaming', 'FinTech', 'HealthTech'],
    requiredSkills: {
      technical: ['Mobile UI Design', 'API Integration', 'State Management', 'App Publishing', 'Testing'],
      nonTechnical: ['Creativity', 'Problem Solving', 'Teamwork'],
      toolsAndLanguages: ['React Native', 'Flutter', 'JavaScript', 'Dart', 'Android Studio', 'Xcode', 'Git', 'Firebase']
    }
  }
];

const recommendations = [
  // JavaScript
  { targetSkill: 'JavaScript', type: 'Course', title: 'The Complete JavaScript Course 2024', provider: 'Udemy - Jonas Schmedtmann', link: 'https://www.udemy.com/course/the-complete-javascript-course/', difficultyLevel: 'Beginner', durationHours: 69, isFree: false, tags: ['javascript', 'web'] },
  { targetSkill: 'JavaScript', type: 'Tutorial', title: 'JavaScript Full Course for Beginners', provider: 'freeCodeCamp (YouTube)', link: 'https://www.youtube.com/watch?v=PkZNo7MFNFg', difficultyLevel: 'Beginner', durationHours: 5, isFree: true, tags: ['javascript', 'web'] },
  { targetSkill: 'JavaScript', type: 'Course', title: 'JavaScript Algorithms and Data Structures', provider: 'freeCodeCamp', link: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', difficultyLevel: 'Intermediate', durationHours: 40, isFree: true, tags: ['javascript', 'dsa'] },

  // Python
  { targetSkill: 'Python', type: 'Course', title: '100 Days of Code: The Complete Python Pro Bootcamp', provider: 'Udemy - Angela Yu', link: 'https://www.udemy.com/course/100-days-of-code/', difficultyLevel: 'Beginner', durationHours: 60, isFree: false, tags: ['python', 'programming'] },
  { targetSkill: 'Python', type: 'Tutorial', title: 'Python for Everybody Specialization', provider: 'Coursera - University of Michigan', link: 'https://www.coursera.org/specializations/python', difficultyLevel: 'Beginner', durationHours: 30, isFree: false, tags: ['python'] },
  { targetSkill: 'Python', type: 'Tutorial', title: 'Python Tutorial for Beginners', provider: 'freeCodeCamp (YouTube)', link: 'https://www.youtube.com/watch?v=rfscVS0vtbw', difficultyLevel: 'Beginner', durationHours: 4, isFree: true, tags: ['python'] },

  // React
  { targetSkill: 'React', type: 'Course', title: 'React - The Complete Guide 2024', provider: 'Udemy - Maximilian Schwarzmüller', link: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/', difficultyLevel: 'Intermediate', durationHours: 68, isFree: false, tags: ['react', 'frontend'] },
  { targetSkill: 'React', type: 'Tutorial', title: 'React Full Course for free (2024)', provider: 'Bro Code (YouTube)', link: 'https://www.youtube.com/watch?v=CgkZ7MvWUAA', difficultyLevel: 'Beginner', durationHours: 9, isFree: true, tags: ['react', 'frontend'] },

  // Node.js
  { targetSkill: 'Node.js', type: 'Course', title: 'NodeJS - The Complete Guide (MVC, REST APIs, GraphQL)', provider: 'Udemy - Maximilian Schwarzmüller', link: 'https://www.udemy.com/course/nodejs-the-complete-guide/', difficultyLevel: 'Intermediate', durationHours: 40, isFree: false, tags: ['nodejs', 'backend'] },
  { targetSkill: 'Node.js', type: 'Tutorial', title: 'Node.js Full Course for Beginners', provider: 'freeCodeCamp (YouTube)', link: 'https://www.youtube.com/watch?v=f2EqECiTBL8', difficultyLevel: 'Beginner', durationHours: 7, isFree: true, tags: ['nodejs', 'backend'] },

  // SQL
  { targetSkill: 'SQL', type: 'Course', title: 'The Complete SQL Bootcamp', provider: 'Udemy - Jose Portilla', link: 'https://www.udemy.com/course/the-complete-sql-bootcamp/', difficultyLevel: 'Beginner', durationHours: 9, isFree: false, tags: ['sql', 'database'] },
  { targetSkill: 'SQL', type: 'Tutorial', title: 'SQL Tutorial - Full Database Course for Beginners', provider: 'freeCodeCamp (YouTube)', link: 'https://www.youtube.com/watch?v=HXV3zeQKqGY', difficultyLevel: 'Beginner', durationHours: 4, isFree: true, tags: ['sql'] },

  // Machine Learning
  { targetSkill: 'Machine Learning', type: 'Course', title: 'Machine Learning Specialization', provider: 'Coursera - Andrew Ng', link: 'https://www.coursera.org/specializations/machine-learning-introduction', difficultyLevel: 'Intermediate', durationHours: 100, isFree: false, tags: ['ml', 'ai'] },
  { targetSkill: 'Machine Learning', type: 'Tutorial', title: 'Machine Learning with Python', provider: 'freeCodeCamp (YouTube)', link: 'https://www.youtube.com/watch?v=i_LwzRVP7bg', difficultyLevel: 'Intermediate', durationHours: 10, isFree: true, tags: ['ml', 'python'] },

  // Git
  { targetSkill: 'Git', type: 'Course', title: 'Git & GitHub Bootcamp', provider: 'Udemy - Colt Steele', link: 'https://www.udemy.com/course/git-and-github-bootcamp/', difficultyLevel: 'Beginner', durationHours: 17, isFree: false, tags: ['git', 'devops'] },
  { targetSkill: 'Git', type: 'Tutorial', title: 'Git Tutorial for Beginners', provider: 'Traversy Media (YouTube)', link: 'https://www.youtube.com/watch?v=SWYqp7iY_Tc', difficultyLevel: 'Beginner', durationHours: 1, isFree: true, tags: ['git'] },

  // Docker
  { targetSkill: 'Docker', type: 'Course', title: 'Docker & Kubernetes: The Practical Guide', provider: 'Udemy - Maximilian Schwarzmüller', link: 'https://www.udemy.com/course/docker-kubernetes-the-practical-guide/', difficultyLevel: 'Intermediate', durationHours: 23, isFree: false, tags: ['docker', 'devops'] },
  { targetSkill: 'Docker', type: 'Tutorial', title: 'Docker Tutorial for Beginners', provider: 'TechWorld with Nana (YouTube)', link: 'https://www.youtube.com/watch?v=3c-iBn73dDE', difficultyLevel: 'Beginner', durationHours: 3, isFree: true, tags: ['docker'] },

  // Data Structures & Algorithms
  { targetSkill: 'Data Structures', type: 'Course', title: 'Master the Coding Interview: Data Structures + Algorithms', provider: 'Udemy - Andrei Neagoie', link: 'https://www.udemy.com/course/master-the-coding-interview-data-structures-algorithms/', difficultyLevel: 'Intermediate', durationHours: 19, isFree: false, tags: ['dsa', 'algorithms'] },
  { targetSkill: 'Algorithms', type: 'Course', title: 'Algorithms Specialization', provider: 'Coursera - Stanford University', link: 'https://www.coursera.org/specializations/algorithms', difficultyLevel: 'Advanced', durationHours: 60, isFree: false, tags: ['algorithms'] },

  // HTML & CSS
  { targetSkill: 'HTML', type: 'Course', title: 'Responsive Web Design Certification', provider: 'freeCodeCamp', link: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/', difficultyLevel: 'Beginner', durationHours: 20, isFree: true, tags: ['html', 'css', 'frontend'] },
  { targetSkill: 'CSS', type: 'Tutorial', title: 'CSS Full Course (Flexbox, Grid, and more)', provider: 'Dave Gray (YouTube)', link: 'https://www.youtube.com/watch?v=n4R2E7O-Ngo', difficultyLevel: 'Beginner', durationHours: 11, isFree: true, tags: ['css', 'frontend'] },

  // MongoDB
  { targetSkill: 'MongoDB', type: 'Course', title: 'MongoDB - The Complete Developer\'s Guide', provider: 'Udemy - Maximilian Schwarzmüller', link: 'https://www.udemy.com/course/mongodb-the-complete-developers-guide/', difficultyLevel: 'Beginner', durationHours: 17, isFree: false, tags: ['mongodb', 'database'] },

  // AWS
  { targetSkill: 'AWS', type: 'Certification', title: 'AWS Certified Solutions Architect – Associate', provider: 'Amazon Web Services', link: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/', difficultyLevel: 'Intermediate', durationHours: 40, isFree: false, tags: ['aws', 'cloud'] },
  { targetSkill: 'AWS', type: 'Tutorial', title: 'AWS Tutorial for Beginners', provider: 'Simplilearn (YouTube)', link: 'https://www.youtube.com/watch?v=k1RI5locZE4', difficultyLevel: 'Beginner', durationHours: 4, isFree: true, tags: ['aws', 'cloud'] },

  // System Design
  { targetSkill: 'System Design', type: 'Course', title: 'Grokking the System Design Interview', provider: 'Educative.io', link: 'https://www.educative.io/courses/grokking-the-system-design-interview', difficultyLevel: 'Advanced', durationHours: 20, isFree: false, tags: ['system design', 'architecture'] },

  // Communication
  { targetSkill: 'Communication', type: 'Course', title: 'Improving Communication Skills', provider: 'Coursera - University of Pennsylvania', link: 'https://www.coursera.org/learn/wharton-communication-skills', difficultyLevel: 'Beginner', durationHours: 8, isFree: false, tags: ['soft skills'] },

  // Problem Solving
  { targetSkill: 'Problem Solving', type: 'Project', title: 'LeetCode Daily Practice (Practice 100 problems)', provider: 'LeetCode', link: 'https://leetcode.com/problemset/', difficultyLevel: 'Intermediate', durationHours: 50, isFree: true, tags: ['problem solving', 'dsa'] },

  // Figma
  { targetSkill: 'Figma', type: 'Tutorial', title: 'Figma UI Design Tutorial for Beginners', provider: 'Traversy Media (YouTube)', link: 'https://www.youtube.com/watch?v=FTFaQWZBqQ8', difficultyLevel: 'Beginner', durationHours: 1, isFree: true, tags: ['figma', 'design'] },

  // React Native
  { targetSkill: 'React Native', type: 'Course', title: 'React Native - The Practical Guide 2024', provider: 'Udemy - Maximilian Schwarzmüller', link: 'https://www.udemy.com/course/react-native-the-practical-guide/', difficultyLevel: 'Intermediate', durationHours: 40, isFree: false, tags: ['react native', 'mobile'] },

  // TensorFlow
  { targetSkill: 'TensorFlow', type: 'Course', title: 'TensorFlow Developer Certificate', provider: 'Google / Coursera', link: 'https://www.coursera.org/professional-certificates/tensorflow-in-practice', difficultyLevel: 'Advanced', durationHours: 64, isFree: false, tags: ['tensorflow', 'ml'] },

  // Cybersecurity
  { targetSkill: 'Network Security', type: 'Course', title: 'Network Security Fundamentals', provider: 'Cisco Networking Academy', link: 'https://www.netacad.com/courses/security/network-security', difficultyLevel: 'Beginner', durationHours: 70, isFree: false, tags: ['security', 'network'] },
  { targetSkill: 'Network Security', type: 'Tutorial', title: 'Network Security Tutorial for Beginners', provider: 'Simplilearn (YouTube)', link: 'https://www.youtube.com/watch?v=k1RI5locZE4', difficultyLevel: 'Beginner', durationHours: 4, isFree: true, tags: ['security', 'network', 'free'] },
  
  { targetSkill: 'Penetration Testing', type: 'Course', title: 'CompTIA PenTest+', provider: 'CompTIA', link: 'https://www.comptia.org/certifications/pentest', difficultyLevel: 'Intermediate', durationHours: 85, isFree: false, tags: ['security', 'testing'] },
  { targetSkill: 'Penetration Testing', type: 'Tutorial', title: 'Full Ethical Hacking Course - Network Penetration Testing', provider: 'freeCodeCamp (YouTube)', link: 'https://www.youtube.com/watch?v=3Kq1MIfIGCE', difficultyLevel: 'Beginner', durationHours: 15, isFree: true, tags: ['security', 'testing', 'hacking'] },
  
  { targetSkill: 'Vulnerability Assessment', type: 'Tutorial', title: 'Vulnerability Management Basics', provider: 'Qualys Training (YouTube)', link: 'https://www.youtube.com/user/QualysInc', difficultyLevel: 'Beginner', durationHours: 5, isFree: true, tags: ['security', 'assessment'] },
  
  { targetSkill: 'Incident Response', type: 'Course', title: 'Incident Response and Handling', provider: 'SANS Institute', link: 'https://www.sans.org/cyber-security-courses/incident-response-team-management/', difficultyLevel: 'Advanced', durationHours: 40, isFree: false, tags: ['security', 'response'] },
  { targetSkill: 'Incident Response', type: 'Tutorial', title: 'Introduction to Incident Response', provider: 'HackerSploit (YouTube)', link: 'https://www.youtube.com/watch?v=T_T5ZLZ1pA0', difficultyLevel: 'Intermediate', durationHours: 2, isFree: true, tags: ['security', 'response'] },
  
  { targetSkill: 'Cryptography', type: 'Course', title: 'Cryptography I', provider: 'Coursera - Stanford University', link: 'https://www.coursera.org/learn/crypto', difficultyLevel: 'Intermediate', durationHours: 35, isFree: true, tags: ['security', 'math', 'free'] },
  { targetSkill: 'Cryptography', type: 'Tutorial', title: 'Cryptography Full Course', provider: 'Neso Academy (YouTube)', link: 'https://www.youtube.com/watch?v=ZGhMQvH_Aak', difficultyLevel: 'Beginner', durationHours: 8, isFree: true, tags: ['security', 'math'] },

  { targetSkill: 'SIEM', type: 'Course', title: 'Splunk Fundamentals 1', provider: 'Splunk', link: 'https://www.splunk.com/en_us/training/free-courses/splunk-fundamentals-1.html', difficultyLevel: 'Beginner', durationHours: 10, isFree: true, tags: ['security', 'splunk'] },
  
  { targetSkill: 'Linux', type: 'Course', title: 'Linux Mastery: Master the Linux Command Line', provider: 'Udemy - Ziyad Yehia', link: 'https://www.udemy.com/course/linux-mastery/', difficultyLevel: 'Beginner', durationHours: 12, isFree: false, tags: ['linux', 'os'] },
  { targetSkill: 'Linux', type: 'Tutorial', title: 'Linux Operating System - Crash Course for Beginners', provider: 'freeCodeCamp (YouTube)', link: 'https://www.youtube.com/watch?v=sWbUDq4S6Y8', difficultyLevel: 'Beginner', durationHours: 2, isFree: true, tags: ['linux', 'os', 'free'] },

  { targetSkill: 'Wireshark', type: 'Tutorial', title: 'Wireshark Crash Course for Beginners', provider: 'David Bombal (YouTube)', link: 'https://www.youtube.com/watch?v=OUBvrAWeEXQ', difficultyLevel: 'Beginner', durationHours: 2, isFree: true, tags: ['security', 'network'] },

  { targetSkill: 'Metasploit', type: 'Tutorial', title: 'Metasploit For Beginners', provider: 'HackerSploit (YouTube)', link: 'https://www.youtube.com/watch?v=8lEZPBMEioE', difficultyLevel: 'Beginner', durationHours: 1, isFree: true, tags: ['security', 'hacking', 'tools'] },
  { targetSkill: 'Metasploit', type: 'Course', title: 'Metasploit Framework Course', provider: 'FreeCodeCamp (YouTube)', link: 'https://www.youtube.com/watch?v=8lEZPBMEioE', difficultyLevel: 'Intermediate', durationHours: 4, isFree: true, tags: ['security', 'hacking'] },

  { targetSkill: 'Nmap', type: 'Tutorial', title: 'Nmap Tutorial for Beginners', provider: 'NetworkChuck (YouTube)', link: 'https://www.youtube.com/watch?v=4tq1CqDz1d8', difficultyLevel: 'Beginner', durationHours: 1, isFree: true, tags: ['security', 'network', 'tools'] },

  { targetSkill: 'Splunk', type: 'Tutorial', title: 'Splunk Tutorial for Beginners', provider: 'Edureka (YouTube)', link: 'https://www.youtube.com/watch?v=cZpB5s_j6N4', difficultyLevel: 'Beginner', durationHours: 2, isFree: true, tags: ['security', 'siem'] },
  
  { targetSkill: 'Ethical Mindset', type: 'Course', title: 'Introduction to Cybersecurity', provider: 'Cisco Networking Academy', link: 'https://www.skillsforall.com/course/introduction-to-cybersecurity', difficultyLevel: 'Beginner', durationHours: 15, isFree: true, tags: ['security', 'soft skills'] },

  // General catch-all for cybersecurity searches
  { targetSkill: 'Cybersecurity', type: 'Course', title: 'Introduction to Cybersecurity', provider: 'Cisco Networking Academy', link: 'https://www.skillsforall.com/course/introduction-to-cybersecurity', difficultyLevel: 'Beginner', durationHours: 15, isFree: true, tags: ['security', 'getting started'] },
  { targetSkill: 'Cybersecurity', type: 'Course', title: 'Google Cybersecurity Professional Certificate', provider: 'Google / Coursera', link: 'https://www.coursera.org/professional-certificates/google-cybersecurity', difficultyLevel: 'Beginner', durationHours: 120, isFree: false, tags: ['security', 'certification'] },
  { targetSkill: 'Cybersecurity', type: 'Course', title: 'Cyber Security Full Course for Beginner', provider: 'My CS (YouTube)', link: 'https://www.youtube.com/watch?v=inWWhr5tnEA', difficultyLevel: 'Beginner', durationHours: 11, isFree: true, tags: ['security', 'free'] }
];

const seedDB = async () => {
  await connectDB();
  try {
    await IndustryRole.deleteMany({});
    await Recommendation.deleteMany({});
    await IndustryRole.insertMany(industryRoles);
    await Recommendation.insertMany(recommendations);
    console.log('✅ Database seeded successfully!');
    console.log(`   → ${industryRoles.length} Industry Roles added`);
    console.log(`   → ${recommendations.length} Recommendations added`);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
  } finally {
    mongoose.connection.close();
  }
};

seedDB();
