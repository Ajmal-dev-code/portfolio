const defaultStudentData = {
  profile: {
    fullName: "Aarav Sharma",
    photo: "assets/student-photo.png",
    grade: "Grade 8",
    school: "Sunrise International School",
    cityCountry: "New Delhi, India",
    dob: "2012-08-12",
    careerGoal: "Aerospace Engineer",
    introduction: "I am passionate about mathematics, coding, public speaking, and scientific innovation. Through GEMMA Clubs, I continuously develop my skills and participate in national and international competitions.",
    aboutMe: "I love exploring how things work, from the algorithms in Scratch games to the sensors in smart irrigation systems. I dedicate my free time to building tech projects, practicing math puzzles, and debating topics of global interest.",
    resumeUrl: "assets/resume.html"
  },
  stats: {
    projectsCount: 3,
    awardsCount: 5,
    clubsCount: 5,
    academicPercentage: 92
  },
  hobbies: ["Astronomy", "Robotics", "Chess", "Reading Science Fiction", "Drawing"],
  interests: ["Mathematics", "Coding", "Robotics", "Public Speaking", "Chess"],
  skills: {
    academic: [
      { name: "Mental Math", level: 95 },
      { name: "Logical Reasoning", level: 90 },
      { name: "Problem Solving", level: 92 }
    ],
    technical: [
      { name: "Scratch Programming", level: 90 },
      { name: "HTML & CSS", level: 85 },
      { name: "Canva", level: 80 },
      { name: "PowerPoint", level: 85 }
    ],
    soft: [
      { name: "Leadership", level: 85 },
      { name: "Teamwork", level: 90 },
      { name: "Public Speaking", level: 88 },
      { name: "Creativity", level: 92 }
    ]
  },
  academics: {
    overallPercentage: 92,
    subjects: [
      { name: "Mathematics", grade: "A+" },
      { name: "Science", grade: "A" },
      { name: "English", grade: "A" },
      { name: "Computer Science", grade: "A+" },
      { name: "Social Studies", grade: "B+" }
    ]
  },
  clubs: [
    {
      id: "abacus-club",
      name: "Abacus Club",
      duration: "2 Years",
      achievements: [
        "2 years participation",
        "State-level finalist"
      ],
      description: "Trained in advanced mental calculation methodologies, enhancing speed and accuracy for math challenges."
    },
    {
      id: "coding-club",
      name: "Coding Club",
      duration: "1 Year",
      achievements: [
        "Built 5 Scratch projects",
        "Participated in coding challenges"
      ],
      description: "Explored creative computing, game mechanics, and block-based programming paradigms to solve logic riddles."
    },
    {
      id: "math-club",
      name: "Mathematics Club",
      duration: "1 Year",
      achievements: [
        "Active member in inter-school quizzes",
        "Assisted junior students with math homework"
      ],
      description: "Delved into olympiad problems, mathematical logic puzzles, and geometric modeling outside school hours."
    },
    {
      id: "speaking-club",
      name: "Public Speaking Club",
      duration: "2 Years",
      achievements: [
        "Represented school in regional debates",
        "Won Best Speaker award in grade-level mock debates"
      ],
      description: "Honed speech delivery, impromptu communication, structuring persuasive arguments, and storytelling techniques."
    },
    {
      id: "science-club",
      name: "Science Club",
      duration: "1 Year",
      achievements: [
        "Conducted physics and chemistry experiments",
        "Designed the Smart Irrigation System prototype"
      ],
      description: "Explored scientific research methods, eco-friendly systems, and applied physics through hands-on models."
    }
  ],
  achievements: [
    {
      competition: "International Abacus Olympiad",
      result: "Gold Medal",
      year: "2025",
      type: "gold"
    },
    {
      competition: "International Essay Writing Competition",
      result: "Silver Medal",
      year: "2025",
      type: "silver"
    },
    {
      competition: "Young Scientist Award",
      result: "Top 20 Finalist",
      year: "2024",
      type: "finalist"
    },
    {
      competition: "International Student Speaker Competition",
      result: "Bronze Medal",
      year: "2024",
      type: "bronze"
    },
    {
      competition: "International Painting Olympics",
      result: "Participation",
      year: "2023",
      type: "participation"
    }
  ],
  projects: [
    {
      id: "irrigation-system",
      title: "Smart Irrigation System",
      category: "Science",
      image: "assets/irrigation-project.png",
      tags: ["Science", "Arduino", "Environment"],
      description: "A smart environmental science project designed to automate soil watering based on real-time moisture readings.",
      details: [
        "Uses soil moisture sensors connected to a microcontroller.",
        "Triggers water pump automatically when soil dryness exceeds set threshold.",
        "Won the prestigious School Innovation Award."
      ]
    },
    {
      id: "temple-adventure",
      title: "Scratch Game: Temple Adventure",
      category: "Games",
      image: "assets/scratch-game.png",
      tags: ["Scratch", "Game Design", "Logic"],
      description: "A challenging platformer adventure game built completely inside the Scratch block-based environment.",
      details: [
        "Designed multiple obstacle levels and character sprites.",
        "Includes progressive difficulty levels and a high-score system.",
        "Features responsive fluid controls and collision detection."
      ]
    },
    {
      id: "climate-website",
      title: "Climate Change Awareness Website",
      category: "Web",
      image: "assets/climate-website.png",
      tags: ["HTML", "CSS", "UI/UX"],
      description: "An educational responsive website designed to raise awareness about global warming and climate actions.",
      details: [
        "Built from scratch using semantic HTML5 structures and CSS3 styling.",
        "Includes interactive educational facts, graphs, and simple quizzes.",
        "Fully optimized for mobile, tablet, and desktop viewports."
      ]
    }
  ],
  certificates: [
    {
      title: "International Abacus Olympiad - Gold Medal",
      image: "assets/cert-abacus.png",
      type: "Certificate"
    },
    {
      title: "International Essay Writing - Silver Medal",
      image: "assets/cert-essay.png",
      type: "Certificate"
    },
    {
      title: "Young Scientist Award - Top 20 Finalist",
      image: "assets/cert-science.png",
      type: "Award"
    },
    {
      title: "GEMA Coding Club - 5 Scratch Projects Completed",
      image: "assets/cert-coding.png",
      type: "Certificate"
    },
    {
      title: "International Painting Olympics - Participation",
      image: "assets/cert-painting.png",
      type: "Participation"
    },
    {
      title: "GEMA Leadership Award Medal",
      image: "assets/medal-gold.png",
      type: "Medal"
    }
  ],
  blogs: [
    {
      id: "blog-1",
      title: "How Abacus Improved My Mental Math Skills",
      date: "May 15, 2026",
      readTime: "3 min read",
      excerpt: "My journey with the abacus started two years ago. Discover how shifting beads mentally helped me compute complex equations in seconds and boosted my cognitive focus.",
      content: "When I first joined the Abacus Club, I was intimidated by the speed at which senior students computed math. But as I practiced shifting the physical beads, a fascinating transformation occurred. I began to visualize the abacus in my head. Today, I don't need a physical tool; I just move the imaginary beads in my mind to add, subtract, multiply, and divide massive numbers in seconds. This mental abacus training didn't just help me win the Gold Medal at the International Abacus Olympiad, it also expanded my working memory, improved my spatial reasoning, and gave me immense confidence to tackle complex physics and coding equations."
    },
    {
      id: "blog-2",
      title: "My Experience at the International Student Speaker Competition",
      date: "April 20, 2026",
      readTime: "4 min read",
      excerpt: "Stepping onto a global stage with a microphone in hand was terrifying. Read about the speech that earned me a Bronze Medal and taught me the true power of voice.",
      content: "Public speaking was never easy for me. I remember standing in front of my mirror, stuttering through class presentations. Joining the GEMMA Public Speaking Club changed everything. Under the guidance of our mentors, I learned that speaking isn't about memorizing words—it is about sharing a message. When I qualified for the International Student Speaker Competition, I selected a topic close to my heart: 'How Kids Can Design Eco-Solutions'. Standing before a global audience of hundreds was nerve-wracking, but when I began speaking, the passion overtook the fear. Winning the Bronze Medal was wonderful, but the real reward was realizing that my voice, even as a Grade 8 student, has the power to inspire others."
    },
    {
      id: "blog-3",
      title: "Why Coding is Important for Future Careers",
      date: "March 10, 2026",
      readTime: "3 min read",
      excerpt: "Is coding just about building games, or is it a foundational literacy for the 21st century? Here's my perspective on why every student should learn to code.",
      content: "Many of my classmates think coding is only for people who want to become software engineers. But my experience in the Coding Club has shown me that coding is actually a new form of literacy. When I build a Scratch game or code a web page, I am not just typing commands; I am breaking down a complex problem into smaller, logical steps. This computational thinking is valuable in every field—whether you want to be an Aerospace Engineer like me, a doctor analyzing genomic data, an artist designing digital illustrations, or an economist modeling market trends. Learning to code teaches you how to think, how to fail productively (debugging!), and how to build solutions from nothing."
    }
  ],
  testimonials: [
    {
      author: "Mrs. Evelyn Vance",
      relation: "Science & Tech Teacher, Sunrise International School",
      text: "Aarav consistently demonstrates curiosity, discipline, and leadership in every activity. His project, the Smart Irrigation System, showcased a depth of scientific application and technical problem-solving that is rare for a student of his grade."
    },
    {
      author: "Mr. & Mrs. Sharma",
      relation: "Parents",
      text: "The GEMMA Clubs have significantly improved Aarav's confidence and problem-solving abilities. Watching him present his ideas at debates and build real-world working models at home has been incredibly fulfilling."
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = defaultStudentData;
}
