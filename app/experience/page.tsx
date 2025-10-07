
'use client';

import Card from '../../components/ui/Card';

export default function Experience() {
  const experiences = [
    {
  "title": "Sales and Marketing Intern",
  "company": "Changan Deepal Showroom",
  "period": "2025",
  "location": "Naxal, Kathmandu, Nepal",
  "description": "Supported sales and marketing operations for Changan automobiles. Assisted in client management, promotional campaigns, and market research. Collaborated with senior team members to strategize marketing initiatives and improve showroom customer experience.",
  "achievements": [
    "Assisted in planning and executing showroom marketing campaigns",
    "Managed client inquiries and improved lead follow-up process",
    "Analyzed competitor offerings and contributed to sales strategy recommendations"
  ],
  "technologies": ["Meta Ads", "CRM Tools", "Social Media Marketing"],
  "image": "Modern car showroom, Changan automobiles displayed, professional sales team, marketing campaign setup, customer interactions"
   },    

    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      period: "2020 - 2022",
      location: "Austin, TX",
      description: "Developed and maintained multiple client projects using React, Node.js, and PostgreSQL. Collaborated with design team to create pixel-perfect user interfaces. Implemented real-time features using WebSocket technology.",
      achievements: [
        "Built 3 major client applications from scratch",
        "Improved code coverage from 60% to 90%",
        "Reduced bug reports by 45% through quality improvements"
      ],
      technologies: ["React", "Express.js", "PostgreSQL", "Redux", "Jest"],
      image: "Startup office environment, young developers coding, modern workspace, creative tech startup, collaborative development team, innovative workplace"
    },
    {
      title: "Frontend Developer",
      company: "WebDesign Pro",
      period: "2019 - 2020",
      location: "Remote",
      description: "Specialized in creating responsive and interactive user interfaces for various client projects. Worked closely with UX designers to implement design systems and ensure consistent user experiences across platforms.",
      achievements: [
        "Delivered 15+ responsive websites",
        "Improved mobile performance by 35%",
        "Created reusable component library"
      ],
      technologies: ["React", "Vue.js", "Sass", "Webpack", "Figma"],
      image: "Web design workspace, frontend developer working, multiple monitors setup, creative web development, responsive design mockups, modern development environment"
    },
    {
      title: "Junior Developer",
      company: "CodeCrafters",
      period: "2018 - 2019",
      location: "New York, NY",
      description: "Started my professional journey as a junior developer, learning industry best practices and contributing to various projects. Focused on frontend development while gaining experience with backend technologies.",
      achievements: [
        "Completed 20+ feature implementations",
        "Achieved 95% on-time delivery rate",
        "Received 'Rising Star' award"
      ],
      technologies: ["HTML/CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
      image: "Junior developer learning, mentorship environment, coding bootcamp atmosphere, professional growth, entry-level developer workspace, learning and development"
    }
  ];

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "University of Technology",
      period: "2014 - 2018",
      location: "California, USA",
      description: "Graduated with honors, specializing in software engineering and web development. Active member of coding club and participated in multiple hackathons.",
      image: "Computer science education, university campus, technology degree, academic achievement, graduation ceremony, educational excellence"
    },
    {
      degree: "Full Stack Web Development Bootcamp",
      school: "CodeAcademy Pro",
      period: "2017 - 2018",
      location: "Online",
      description: "Intensive 6-month program focused on modern web development technologies including React, Node.js, and database management.",
      image: "Coding bootcamp environment, intensive programming course, web development training, online learning platform, coding education, technical skills development"
    }
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Experience</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            My professional journey and educational background
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Work Experience</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <div className="w-full h-40 overflow-hidden rounded-lg">
                      <img
                        src={`https://readdy.ai/api/search-image?query=$%7Bexp.image%7D&width=300&height=200&seq=exp-${index}&orientation=landscape`}
                        alt={exp.company}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                      <h3 className="text-xl font-semibold">{exp.title}</h3>
                      <span className="text-sm text-blue-600 dark:text-blue-400">{exp.period}</span>
                    </div>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-1">{exp.company}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{exp.location}</p>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">{exp.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold mb-2">Key Achievements:</h4>
                      <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-8">Education</h2>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card key={index} className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <div className="w-full h-40 overflow-hidden rounded-lg">
                      <img
                        src={`https://readdy.ai/api/search-image?query=$%7Bedu.image%7D&width=300&height=200&seq=edu-${index}&orientation=landscape`}
                        alt={edu.school}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                      <h3 className="text-xl font-semibold">{edu.degree}</h3>
                      <span className="text-sm text-blue-600 dark:text-blue-400">{edu.period}</span>
                    </div>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-1">{edu.school}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{edu.location}</p>
                    <p className="text-gray-700 dark:text-gray-300">{edu.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
