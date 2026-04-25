export interface Course {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  duration: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  program: string;
  year: string;
  achievements: string[];
  testimonial: string;
  avatar: string;
  bio?: string;
  detailedAchievements?: { title: string; description: string; score: number }[];
  projects?: { title: string; description: string; role: string }[];
}

export interface SchoolAward {
  id: string;
  title: string;
  description: string;
  year: string;
  icon: 'award' | 'star' | 'trophy' | 'medal';
}

export const coursesData: Course[] = [
  {
    id: "c1",
    title: "Advanced Mathematics",
    description: "Master calculus, linear algebra, and probability with our comprehensive advanced mathematics course.",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
    category: "Science",
    duration: "12 Weeks"
  },
  {
    id: "c2",
    title: "Introduction to Computer Science",
    description: "Learn the fundamentals of programming, algorithms, and data structures using Python.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    category: "Technology",
    duration: "10 Weeks"
  },
  {
    id: "c3",
    title: "Global History & Politics",
    description: "Explore the events that shaped our modern world in this interactive history program.",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80",
    category: "Humanities",
    duration: "8 Weeks"
  },
  {
    id: "c4",
    title: "Creative Arts & Design",
    description: "Develop your artistic skills through practical workshops in painting, digital art, and sculpture.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    category: "Arts",
    duration: "14 Weeks"
  },
  {
    id: "c5",
    title: "Environmental Science",
    description: "Study ecosystems, sustainability, and climate change in our hands-on environmental science course.",
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80",
    category: "Science",
    duration: "12 Weeks"
  },
  {
    id: "c6",
    title: "Business Leadership",
    description: "Learn the principles of management, economics, and leadership for the modern business world.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
    category: "Business",
    duration: "10 Weeks"
  }
];

export const newsData: NewsItem[] = [
  {
    id: "n1",
    title: "EduSchool Wins National Science Award",
    date: "October 15, 2024",
    description: "Our senior science team took first place at the annual National Innovation and Science Fair.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "n2",
    title: "New Technology Center Opening",
    date: "September 28, 2024",
    description: "We are thrilled to announce the opening of our state-of-the-art computer science and robotics lab.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "n3",
    title: "Spring Arts Festival Announced",
    date: "September 10, 2024",
    description: "Join us for a week of performances, galleries, and workshops showcasing our talented students.",
    image: "https://images.unsplash.com/photo-1493225457224-eda8e26868cc?auto=format&fit=crop&w=800&q=80"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah Jenkins",
    role: "Alumni, Class of '22",
    content: "EduSchool provided me with the perfect foundation for my university studies. The teachers genuinely care about your success.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "t2",
    name: "Michael Chen",
    role: "Parent",
    content: "The transformation we've seen in our son's confidence and academic performance has been simply outstanding.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "t3",
    name: "Elena Rodriguez",
    role: "Current Student",
    content: "The robotics program here is amazing. We get hands-on experience with equipment I never thought I'd use in high school.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  }
];

export const studentProfilesData: StudentProfile[] = [
  {
    id: "sp1",
    name: "Amelia Walker",
    program: "Advanced Mathematics & Physics",
    year: "Senior",
    achievements: ["National Merit Scholar", "Science Olympiad Gold Medalist", "President of Math Club"],
    testimonial: "EduSchool's STEM programs gave me the resources to build a functioning miniature particle accelerator. The support from faculty is incredible.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "sp2",
    name: "Marcus Chen",
    program: "Creative Arts & Design",
    year: "Junior",
    achievements: ["Featured in State Art Gallery", "Scholastic Art Award Winner", "Drama Club Lead"],
    testimonial: "The art studios and dedicated mentors here helped me discover my true voice. I feel prepared and confident to pursue fine arts professionally.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "sp3",
    name: "Zoe Patel",
    program: "Computer Science & Robotics",
    year: "Senior",
    achievements: ["Hackathon First Place", "Developed Campus App", "Robotics Team Captain"],
    testimonial: "We have access to cutting-edge technology and mentors who treat us like real developers. It's the perfect environment to learn and innovate.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "sp4",
    name: "Julian Rivera",
    program: "Business Leadership",
    year: "Sophomore",
    achievements: ["Founder of Student Startup", "Debate Team MVP", "DECA State Champion"],
    testimonial: "The business program doesn't just teach theory; we actually build real companies and solve actual market problems. It's amazing.",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "sp5",
    name: "Sophia Martinez",
    program: "Environmental Science",
    year: "Junior",
    achievements: ["Climate Action Award", "Published Research Paper", "Eco-Club President"],
    testimonial: "The hands-on fieldwork programs are unparalleled. I spent a semester studying local marine ecosystems and it absolutely changed my perspective on conservation.",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "sp6",
    name: "Elijah Thompson",
    program: "Global History & Politics",
    year: "Freshman",
    achievements: ["Model UN Best Delegate", "Historical Essay Winner", "Student Council Rep"],
    testimonial: "Even as a freshman, the level of academic discourse is inspiring. The professors challenge you to think critically about the events shaping our world.",
    avatar: "https://images.unsplash.com/photo-1550525811-e5869dd03032?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "sp7",
    name: "Isabella Rossi",
    program: "Introduction to Computer Science",
    year: "Sophomore",
    achievements: ["Girls Who Code Leader", "Mobile App Contest Finalist", "Peer Tutor"],
    testimonial: "I came in with zero coding experience. Now, I'm building apps and mentoring others. The introductory curriculum is so accessible and empowering.",
    avatar: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "sp8",
    name: "Nathaniel Black",
    program: "Advanced Mathematics",
    year: "Senior",
    achievements: ["International Math Olympiad Team", "Calculus Award of Excellence", "Tutoring Center Coordinator"],
    testimonial: "The level of rigor here prepares you for any top-tier university. But it's the collaborative spirit among students that makes learning here truly special.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  }
];

export const schoolAwardsData: SchoolAward[] = [
  {
    id: "a1",
    title: "National Blue Ribbon School",
    description: "Recognized for overall academic excellence and significant progress in closing achievement gaps among students.",
    year: "2023",
    icon: "award"
  },
  {
    id: "a2",
    title: "State STEM Innovation Prize",
    description: "Awarded to the computer science department for developing a revolutionary open-source educational platform.",
    year: "2024",
    icon: "star"
  },
  {
    id: "a3",
    title: "Alumni Appointed to UN Council",
    description: "EduSchool graduate class of '12 appointed to specialized UN advisory council on global educational initiatives.",
    year: "2022",
    icon: "trophy"
  }
];
