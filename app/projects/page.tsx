
'use client';

import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

export default function Projects() {
  const projects = [
    {
      title: "E-commerce Platform",
      description: "A comprehensive e-commerce solution with user authentication, product catalog, shopping cart, payment integration, and admin dashboard. Built with modern technologies for optimal performance.",
      tech: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
      image: "Modern e-commerce website interface, clean product showcase, professional web design, blue and white color scheme, shopping cart interface, product grid layout, minimalist design",
      github: "https://github.com",
      live: "https://demo.com",
      category: "Full Stack"
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, team collaboration features, project tracking, and intuitive drag-and-drop interface.",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Socket.io", "Tailwind CSS"],
      image: "Task management application interface, kanban board layout, productivity app design, organized project management, clean dashboard interface, modern web application",
      github: "https://github.com",
      live: "https://demo.com",
      category: "Web App"
    },
    {
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media management with comprehensive data visualization, scheduling tools, and performance tracking across multiple platforms.",
      tech: ["React", "D3.js", "Express", "Redis", "Chart.js"],
      image: "Social media analytics dashboard, data visualization charts, modern admin interface, statistics and graphs, professional dashboard design, clean metrics interface",
      github: "https://github.com",
      live: "https://demo.com",
      category: "Dashboard"
    },
    {
      title: "Mobile Banking App",
      description: "Secure mobile banking application with biometric authentication, transaction history, bill payments, and real-time notifications.",
      tech: ["React Native", "Firebase", "Redux", "Biometric Auth"],
      image: "Mobile banking app interface, financial application design, secure banking features, modern mobile UI, clean app design, professional fintech interface",
      github: "https://github.com",
      live: "https://demo.com",
      category: "Mobile"
    },
    {
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing projects, skills, and experience with smooth animations and dark mode support.",
      tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
      image: "Portfolio website design, personal branding, professional web portfolio, creative developer showcase, modern portfolio layout, clean design",
      github: "https://github.com",
      live: "https://demo.com",
      category: "Web Design"
    },
    {
      title: "Weather App",
      description: "Beautiful weather application with location-based forecasts, interactive maps, and detailed weather information with smooth animations.",
      tech: ["React", "OpenWeather API", "Leaflet", "CSS Animations"],
      image: "Weather application interface, meteorological app design, weather forecast display, modern weather app, clean weather interface, professional app design",
      github: "https://github.com",
      live: "https://demo.com",
      category: "Web App"
    }
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">My Projects</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A collection of projects I've worked on, showcasing different technologies and approaches
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img
                  src={`https://readdy.ai/api/search-image?query=$%7Bproject.image%7D&width=400&height=200&seq=project-detail-${index}&orientation=landscape`}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full">
                    {project.category}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <i className="ri-github-line mr-1"></i>
                    Code
                  </Button>
                  <Button size="sm" className="flex-1">
                    <i className="ri-external-link-line mr-1"></i>
                    Live Demo
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
